# Apology & Forgiveness

A mobile-first, seventeen-screen React experience built with Vite. It includes a playful proposal, an eleven-question quiz, a heartfelt apology journey, a screen to choose what kind of support feels helpful, a video surprise, and gentle extras for spending time together. The proposal respects a “no” without repeated prompts, and the quiz includes a question about respecting communication boundaries.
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

When a respondent reviews their quiz and chooses to save it, the selected answers, anonymous button interactions from that visit, and submission time are stored in a private Vercel Blob store. Interaction logs are limited to 1,000 button clicks per submission. Responses older than 48 hours are removed when the API is next accessed. No name or email is collected. Responses can be viewed by entering the administrator code in the app's PIN screen.

To enable this on Vercel:

1. In the Vercel project's **Storage** tab, create a **private Blob** store and connect it to the project. Enable **Add a read-write token env var** so Vercel supplies `BLOB_READ_WRITE_TOKEN` to the deployment.
2. Set `ADMIN_ACCESS_CODE` to a private 12-digit numeric code as a server-side Vercel environment variable. Keep it out of frontend code. Enter this code on the app's PIN screen to view responses; the existing `3661` code still opens the app.
3. Redeploy after connecting storage or changing environment variables.

The Blob SDK stores quiz responses directly in Vercel; no Redis or third-party database is required.

