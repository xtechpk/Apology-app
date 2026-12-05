import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { del, get, list, put } from '@vercel/blob';
import { quizQuestions } from '../src/quiz.js';

const responsePrefix = 'apology/quiz-responses/';
const responseTtlSeconds = 48 * 60 * 60;
const adminAttemptTtlSeconds = 15 * 60;
const maxAdminAttempts = 5;
const adminResponsePageSize = 50;
const maxInteractionEvents = 1000;
// Blob has no atomic counters, so rate limits are best-effort per function instance.
const rateLimits = new Map();

function isValidAnswers(answers) {
  return Array.isArray(answers)
    && answers.length === quizQuestions.length
    && answers.every((answer, index) => (
      Number.isInteger(answer)
      && answer >= 0
      && answer < quizQuestions[index].options.length
    ));
}

function isValidInteractions(interactions) {
  return interactions === undefined || (
    Array.isArray(interactions)
    && interactions.length <= maxInteractionEvents
    && interactions.every((interaction) => (
      interaction
      && typeof interaction.screen === 'string'
      && interaction.screen.length > 0
      && interaction.screen.length <= 40
      && typeof interaction.action === 'string'
      && interaction.action.trim().length > 0
      && interaction.action.length <= 160
      && typeof interaction.occurredAt === 'string'
      && Number.isFinite(Date.parse(interaction.occurredAt))
    ))
  );
}

function isBlobConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function rateLimitKey(request, purpose) {
  const forwardedFor = request.headers['x-forwarded-for'];
  const clientIp = (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor)
    ?.split(',')[0]
    ?.trim() || 'unknown';
  const hashedIp = createHash('sha256').update(clientIp).digest('hex');
  return `apology:rate-limit:${purpose}:${hashedIp}`;
}

function checkRateLimit(request, purpose, maximum) {
  const key = rateLimitKey(request, purpose);
  const now = Date.now();
  for (const [storedKey, entry] of rateLimits) {
    if (entry.expiresAt <= now) rateLimits.delete(storedKey);
  }
  const current = rateLimits.get(key);
  const attempts = current && current.expiresAt > now
    ? current.attempts + 1
    : 1;
  rateLimits.set(key, {
    attempts,
    expiresAt: now + adminAttemptTtlSeconds * 1000,
  });
  return { allowed: attempts <= maximum, key };
}

function hasValidAdminCode(request) {
  const expectedCode = process.env.ADMIN_ACCESS_CODE;
  const authorization = request.headers.authorization;
  if (!expectedCode || !authorization?.startsWith('Bearer ')) return false;

  const provided = Buffer.from(authorization.slice('Bearer '.length));
  const expected = Buffer.from(expectedCode);
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

function parseOffset(value) {
  const normalizedValue = Array.isArray(value) ? value[0] : value;
  const offset = Number(normalizedValue ?? 0);
  return Number.isSafeInteger(offset) && offset >= 0 ? offset : null;
}

async function listResponseBlobs() {
  const responseBlobs = [];
  let cursor;
  let hasMore = true;

  while (hasMore) {
    const page = await list({ prefix: responsePrefix, cursor, limit: 1000 });
    responseBlobs.push(...page.blobs);
    hasMore = page.hasMore;
    cursor = page.cursor;
    if (hasMore && !cursor) throw new Error('Vercel Blob did not return a pagination cursor.');
  }

  return responseBlobs;
}

async function deleteExpiredResponses(responseBlobs, cutoff) {
  const expiredBlobs = responseBlobs.filter((blob) => (
    new Date(blob.uploadedAt).getTime() <= cutoff
  ));
  if (expiredBlobs.length) {
    await del(expiredBlobs.map((blob) => blob.pathname));
  }
}

async function saveResponse(request, response) {
  const answers = request.body?.answers;
  const interactions = request.body?.interactions;
  if (!isValidAnswers(answers)) {
    return response.status(400).json({ error: 'Please answer all quiz questions before saving.' });
  }
  if (!isValidInteractions(interactions)) {
    return response.status(400).json({ error: 'The interaction log is invalid. Please try again.' });
  }

  const submissionLimit = checkRateLimit(request, 'submissions', 30);
  if (!submissionLimit.allowed) {
    return response.status(429).json({ error: 'Too many quiz submissions. Please try again later.' });
  }

  const createdAt = Date.now();
  const record = {
    id: randomUUID(),
    createdAt: new Date(createdAt).toISOString(),
    answers: quizQuestions.map((question, index) => ({
      question: question.prompt,
      answer: question.options[answers[index]],
    })),
    interactions: (interactions || []).map(({ screen, action, occurredAt }) => ({
      screen,
      action: action.trim(),
      occurredAt,
    })),
  };

  const oldResponses = await listResponseBlobs();
  await deleteExpiredResponses(oldResponses, createdAt - responseTtlSeconds * 1000);

  await put(`${responsePrefix}${createdAt}-${record.id}.json`, JSON.stringify(record), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
  });

  return response.status(201).json({ saved: true });
}

async function getResponses(request, response) {
  if (!process.env.ADMIN_ACCESS_CODE) {
    return response.status(503).json({ error: 'Administrator access is not configured.' });
  }

  const limit = checkRateLimit(request, 'admin', maxAdminAttempts);
  if (!limit.allowed) {
    return response.status(429).json({ error: 'Too many code attempts. Try again in 15 minutes.' });
  }

  if (!hasValidAdminCode(request)) {
    return response.status(401).json({ error: 'That code is not correct.' });
  }

  const offset = parseOffset(request.query?.offset);
  if (offset === null) {
    return response.status(400).json({ error: 'Invalid response page.' });
  }

  rateLimits.delete(limit.key);
  const cutoff = Date.now() - responseTtlSeconds * 1000;
  const responseBlobs = await listResponseBlobs();
  await deleteExpiredResponses(responseBlobs, cutoff);

  const currentBlobs = responseBlobs
    .filter((blob) => new Date(blob.uploadedAt).getTime() > cutoff)
    .sort((left, right) => (
      new Date(right.uploadedAt).getTime() - new Date(left.uploadedAt).getTime()
    ));
  const pageBlobs = currentBlobs.slice(offset, offset + adminResponsePageSize);
  const records = await Promise.all(pageBlobs.map(async (blob) => {
    const storedBlob = await get(blob.pathname, { access: 'private', useCache: false });
    if (!storedBlob || storedBlob.statusCode !== 200 || !storedBlob.stream) {
      throw new Error(`Unable to read quiz response ${blob.pathname}.`);
    }
    return JSON.parse(await new Response(storedBlob.stream).text());
  }));

  return response.status(200).json({
    responses: records,
    nextOffset: offset + records.length,
    hasMore: offset + records.length < currentBlobs.length,
  });
}

export default async function handler(request, response) {
  if (request.method !== 'GET' && request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  if (!isBlobConfigured()) {
    return response.status(503).json({
      error: 'Quiz response storage is not configured. Connect a Vercel Blob store to this project and redeploy.',
    });
  }

  try {
    if (request.method === 'POST') return await saveResponse(request, response);
    return await getResponses(request, response);
  } catch (error) {
    console.error('Unable to access Vercel Blob quiz response storage', error);
    return response.status(502).json({ error: 'Quiz responses are temporarily unavailable.' });
  }
}
