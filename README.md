# Akash Siripuram · Portfolio

Live: https://akashsiripuram19.vercel.app

A case-study portfolio with an **"Ask my portfolio"** assistant that answers recruiters' questions using only the facts on the site.

## Structure

| Path | What it is |
|---|---|
| `src/data/profile.js` | **All content.** Edit this file to update the site. The assistant answers from it too. |
| `src/components/` | Page sections (hero, case studies, ask, experience, recognition, contact) |
| `src/lib/knowledge.js` | Turns the profile into facts; offline keyword search for the assistant |
| `api/ask.js` | Vercel serverless function that calls Claude with those facts |
| `public/img/` | Photo and project screenshots (WebP) |
| `public/og.png` | Link-preview image for LinkedIn / WhatsApp |

## Run locally

```bash
npm install
npm run dev
```

`npm run dev` doesn't run `api/`, so the assistant uses its offline keyword search ("search mode"). To try the AI answers locally, use `vercel dev` with `ANTHROPIC_API_KEY` set.

## Turn on AI answers

In the Vercel project: **Settings → Environment Variables**, add `ANTHROPIC_API_KEY`, then redeploy.
Optional: `ASK_MODEL` to choose a different Claude model (default `claude-opus-5-5`).
Without a key, the assistant still works in search mode.

The endpoint caps questions at 500 characters, keeps the last 8 turns, uses low effort and short replies, and rate-limits to 20 questions per visitor per 10 minutes.
