# Akash Siripuram — portfolio

https://akashsiripuram19.vercel.app

Case studies of my work plus **Ask my portfolio**, a chat that answers recruiters' questions using only the facts on this site.

Built with React, Vite and Tailwind CSS v4, deployed on Vercel.

## Editing content

All text lives in [`src/content/site.js`](src/content/site.js): headline, numbers, case studies, projects, experience, wins and skills. The page and the assistant both read from it, so updating that file updates both.

## Project layout

```
api/ask.js            Vercel function: answers questions with Claude, using only the site's facts
src/content/site.js   all site content
src/lib/facts.js      turns content into facts; offline search when the API is unavailable
src/components/       page sections
public/               favicon and link-preview image
```

## Run locally

```bash
npm install
npm run dev
```

`npm run dev` doesn't run the `api/` function, so the chat answers in **search mode**. Use `vercel dev` with `ANTHROPIC_API_KEY` set to try AI answers locally.

## AI answers in production

Add `ANTHROPIC_API_KEY` under Vercel → Settings → Environment Variables and redeploy. `ASK_MODEL` optionally picks a different Claude model (default `claude-opus-5-5`). Questions are capped at 500 characters and 20 per visitor per 10 minutes. Without a key, the chat still works in search mode.
