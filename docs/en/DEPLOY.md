# Run on your computer & go live

You need [Node.js](https://nodejs.org/) **LTS 22+**.

## On your computer

1. Copy `.env.example` to `.env` (the AI can do this).
2. `npm install`
3. Landing / company site: `npm run dev` → open http://localhost:5173
4. Contact → Google Sheet: set `VITE_WEBHOOK_URL` ([recipe](../../examples/form-to-webhook/README.md))
5. In-app database (rare): `npm run dev:app`
6. Check: `npm run check` (green = OK)

Common snags:

- Page won’t open → another window is using the port; close it or ask the AI to change it
- Forgot `.env` → copy `.env.example` again
- Form says no Sheet URL → add `VITE_WEBHOOK_URL` and restart `npm run dev`

## Go live

Tell the AI: *put this site on the internet*. You only need:

| Your site | Where |
|---|---|
| Landing / company (this phase) | Vercel or Cloudflare Pages (free, one click) |
| Later: in-app database | Railway / Render / Fly — ask the AI. **Don’t** keep DB files on Vercel |

Passwords / keys go only on the host dashboard, never on GitHub. Sheet webhook URL stays in host env vars.

Done when: the public link works, [ACCEPTANCE.md](ACCEPTANCE.md) passes, `.env` is not public.
