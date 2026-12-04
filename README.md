# Apology & Forgiveness

A mobile-first, eighteen-screen React experience built with Vite. It includes a playful proposal, a three-question quiz, a heartfelt apology journey, a ready-to-edit note, a screen to choose what kind of support feels helpful, and gentle surprises for spending time together.
The pink PIN-entry screen unlocks the experience with code `3661`.

## Run this project

```bash
npm install
npm run dev
```

## Create a fresh Vite project

```bash
npm create vite@latest apology-app -- --template react
cd apology-app
npm install
```

Copy `src/App.jsx` and `src/App.css` into the new project's `src/` folder, then start it with:

```bash
npm run dev
```

## Share the app

[Download the square heart-themed QR code PNG](./public/heart-qr-apology-app.png). Scanning it opens:
https://apology-app-orpin.vercel.app/

## Quiz response email

After the quiz, the respondent can review their selected answers and must explicitly consent before an email is sent. The recipient is shown in the consent text and is configured in `src/quiz.js`.

For Vercel deployment, add `RESEND_API_KEY` and a verified `RESEND_FROM_EMAIL` as server-side project environment variables. The API key is used only by `api/quiz-response.js`; never put it in frontend code. Use `vercel dev` to test the email function locally, since `npm run dev` starts Vite without Vercel serverless functions.
