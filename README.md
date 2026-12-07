# Akash Siripuram — portfolio

https://akashsiripuram19.vercel.app

Case studies of my work plus **Ask my portfolio**, a chat that answers recruiters' questions using only the facts on this site.

Built with React, Vite and Tailwind CSS v4, deployed on Vercel.

## Design

A blueprint identity drawn from the work itself: configuring systems out of connected components.
Light mode is drafting paper with ultramarine linework; dark mode is blueprint navy. One typeface
(Schibsted Grotesk), amber only for live signals, rules instead of card grids.

## Features

- **Agent graph** (hero): an interactive node graph of the Codex agent built at Oracle. A signal runs
  once from the brief, through the Codex plugin, out to rate schedules, tariffs, business rules and batch
  jobs, into a configured utility where the count reaches 400+. Nodes can be dragged; "Run again" replays
  it. Labelled as an illustration; reduced-motion visitors see the finished state.
- **Ask about me**: a question box under the hero and a chat panel (bottom sheet on phones, drawer on
  desktop) that answers with Claude from this page's facts only, with an offline fallback. Press `/`.
- **Work as spec sheets**: the story at reading width beside a column of results, stack and links.

## Editing content

All text lives in [`src/content/site.js`](src/content/site.js): headline, numbers, case studies, projects, experience, wins and skills. The page and the assistant both read from it, so updating that file updates both. Some details (full job bullets, skills, community roles) are kept there for the assistant but not shown on the page, so the page stays short.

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
