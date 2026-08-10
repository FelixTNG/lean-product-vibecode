# Run on your computer & go live

You need [Node.js](https://nodejs.org/) **LTS 22+**.

## On your computer

1. Copy `.env.example` to `.env` (the AI can do this).
2. `npm install`
3. View / calculate only: `npm run dev` → open http://localhost:5173
4. Need to remember data: `npm run dev:app` → same site, plus storage
5. See saved data: `npm run db:studio`
6. Check: `npm run check` (green = OK)

Common snags:

- Page won’t open → another window is using the port; close it or ask the AI to change it
- Forgot `.env` → copy `.env.example` again
- “Storage is off” while on `npm run dev` → that’s normal; use `npm run dev:app` to save

## Go live

Tell the AI: *put this tool on the internet*. You only need:

| Your tool | Where |
|---|---|
| No saved data | Vercel or Cloudflare Pages (free, one click) |
| Saves data | Railway / Render / Fly — ask the AI. **Don’t** keep data on Vercel (it disappears) |

Passwords / keys go only on the host dashboard, never on GitHub.

Done when: the public link works, [ACCEPTANCE.md](ACCEPTANCE.md) passes, `.env` is not public.
