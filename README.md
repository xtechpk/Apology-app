# Apology & Forgiveness

A mobile-first, nineteen-screen React experience built with Vite. It includes a playful proposal, a ten-question quiz, a heartfelt apology journey, a ready-to-edit note, a screen to choose what kind of support feels helpful, a video surprise, and gentle extras for spending time together.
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

## Quiz response storage

When a respondent reviews their quiz and chooses to save it, the selected answers and submission time are stored in Upstash Redis for 48 hours, then expire automatically. No name or email is collected. Responses can be viewed by entering the administrator code in the app's PIN screen; access attempts are rate-limited.

To enable this on Vercel:

1. Connect a Redis database to the Vercel project. Provide either `UPSTASH_REDIS_REST_URL` with `UPSTASH_REDIS_REST_TOKEN`, or `KV_REST_API_URL` with `KV_REST_API_TOKEN`.
2. Add `ADMIN_ACCESS_CODE` as a server-side Vercel environment variable. Keep it out of frontend code and redeploy after setting it.

