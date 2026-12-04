import { quizQuestions, quizRecipientEmail } from '../src/quiz.js';

function isValidAnswers(answers) {
  return Array.isArray(answers)
    && answers.length === quizQuestions.length
    && answers.every((answer, index) => (
      Number.isInteger(answer)
      && answer >= 0
      && answer < quizQuestions[index].options.length
    ));
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  const { consent, answers } = request.body ?? {};
  if (consent !== true) {
    return response.status(400).json({ error: 'Consent is required before sending answers.' });
  }

  if (!isValidAnswers(answers)) {
    return response.status(400).json({ error: 'Please answer all quiz questions before sending.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !sender) {
    return response.status(503).json({ error: 'Email is not configured yet. Please try again later.' });
  }

  const text = quizQuestions.map((question, index) => (
    `${index + 1}. ${question.prompt}\nSelected answer: ${question.options[answers[index]]}`
  )).join('\n\n');

  let emailResponse;
  try {
    emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [quizRecipientEmail],
        subject: 'Apology app quiz responses',
        text,
      }),
    });
  } catch (error) {
    console.error('Unable to reach the email provider', error);
    return response.status(502).json({ error: 'Email delivery failed. Please try again.' });
  }

  if (!emailResponse.ok) {
    console.error(`Email provider returned status ${emailResponse.status}`);
    return response.status(502).json({ error: 'Email delivery failed. Please try again.' });
  }

  return response.status(200).json({ sent: true });
}
