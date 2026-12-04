import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { quizQuestions } from '../src/quiz.js';

const responseIndexKey = 'apology:quiz-responses:index';
const responseKeyPrefix = 'apology:quiz-response:';
const responseTtlSeconds = 48 * 60 * 60;
const adminAttemptTtlSeconds = 15 * 60;
const maxAdminAttempts = 5;
const adminResponsePageSize = 50;

function isValidAnswers(answers) {
  return Array.isArray(answers)
    && answers.length === quizQuestions.length
    && answers.every((answer, index) => (
      Number.isInteger(answer)
      && answer >= 0
      && answer < quizQuestions[index].options.length
    ));
}

function getRedisConfig() {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const vercelKvUrl = process.env.KV_REST_API_URL;
  const vercelKvToken = process.env.KV_REST_API_TOKEN;
  const url = upstashUrl && upstashToken ? upstashUrl : vercelKvUrl;
  const token = upstashUrl && upstashToken ? upstashToken : vercelKvToken;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

async function redisPipeline(commands) {
  const config = getRedisConfig();
  if (!config) throw new Error('Redis environment variables are missing.');

  const response = await fetch(`${config.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });

  if (!response.ok) throw new Error(`Redis provider returned status ${response.status}.`);

  const results = await response.json();
  if (!Array.isArray(results) || results.some((result) => result.error)) {
    throw new Error('Upstash Redis returned an invalid pipeline response.');
  }
  return results.map((result) => result.result);
}

function rateLimitKey(request, purpose) {
  const forwardedFor = request.headers['x-forwarded-for'];
  const clientIp = (Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor)
    ?.split(',')[0]
    ?.trim() || 'unknown';
  const hashedIp = createHash('sha256').update(clientIp).digest('hex');
  return `apology:rate-limit:${purpose}:${hashedIp}`;
}

async function checkRateLimit(request, purpose, maximum) {
  const key = rateLimitKey(request, purpose);
  const [attempts] = await redisPipeline([
    ['INCR', key],
    ['EXPIRE', key, adminAttemptTtlSeconds],
  ]);
  return { allowed: Number(attempts) <= maximum, key };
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

async function saveResponse(request, response) {
  const answers = request.body?.answers;
  if (!isValidAnswers(answers)) {
    return response.status(400).json({ error: 'Please answer all quiz questions before saving.' });
  }

  const submissionLimit = await checkRateLimit(request, 'submissions', 30);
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
  };

  await redisPipeline([
    ['ZREMRANGEBYSCORE', responseIndexKey, '-inf', createdAt - responseTtlSeconds * 1000],
    ['SET', `${responseKeyPrefix}${record.id}`, JSON.stringify(record), 'EX', responseTtlSeconds],
    ['ZADD', responseIndexKey, createdAt, record.id],
    ['EXPIRE', responseIndexKey, responseTtlSeconds],
  ]);

  return response.status(201).json({ saved: true });
}

async function getResponses(request, response) {
  if (!process.env.ADMIN_ACCESS_CODE) {
    return response.status(503).json({ error: 'Administrator access is not configured.' });
  }

  const limit = await checkRateLimit(request, 'admin', maxAdminAttempts);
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

  await redisPipeline([['DEL', limit.key]]);
  const cutoff = Date.now() - responseTtlSeconds * 1000;
  const [, ids, total] = await redisPipeline([
    ['ZREMRANGEBYSCORE', responseIndexKey, '-inf', cutoff],
    ['ZREVRANGE', responseIndexKey, offset, offset + adminResponsePageSize - 1],
    ['ZCARD', responseIndexKey],
  ]);

  const storedRecords = ids.length
    ? (await redisPipeline([['MGET', ...ids.map((id) => `${responseKeyPrefix}${id}`)]]))[0]
    : [];
  const records = storedRecords.filter(Boolean).map((storedRecord) => JSON.parse(storedRecord));

  return response.status(200).json({
    responses: records,
    nextOffset: offset + ids.length,
    hasMore: offset + ids.length < Number(total),
  });
}

export default async function handler(request, response) {
  if (request.method !== 'GET' && request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  if (!getRedisConfig()) {
    return response.status(503).json({
      error: 'Quiz response storage is not configured. Add the Redis environment variables in Vercel and redeploy.',
    });
  }

  try {
    if (request.method === 'POST') return await saveResponse(request, response);
    return await getResponses(request, response);
  } catch (error) {
    console.error('Unable to access quiz response storage', error);
    return response.status(502).json({ error: 'Quiz responses are temporarily unavailable.' });
  }
}
