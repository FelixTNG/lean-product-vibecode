# Don’t leak passwords

- Copy `.env.example` to `.env`. **Never** put `.env` on GitHub.
- Don’t delete `.gitignore` — that one file blocks secrets + saved data when **you** publish the starter and when a **user** commits their own repo.
- Don’t paste passwords / API keys into Issues, the README, or public chat screenshots.
- Secrets stay in `.env` — tell the AI, don’t paste them into the UI.
- Going live: paste keys on the host dashboard (Vercel, Railway…), not in the code. Ask the AI to review secrets and access before you publish — MIT does not mean it’s safe.
- Don’t publish bank numbers or payment QR in a public README (search engines index it; forks copy it).
