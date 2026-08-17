# Recipe: remember data

1. In the product spec: data **should** be remembered. Say in plain words what to remember (name, email…).
2. Run `npm run dev:app`.
3. Ask the AI to turn on save + add a screen to view / delete. The AI must follow `docs/en/BACKEND_STANDARDS.md` (validate inputs, plain errors, secrets in env).
4. Open `npm run db:studio` to *see* the saved row.
5. Going live: ask the AI to use storage on the host — **don’t** keep data on Vercel (it disappears).

Contact leads still prefer Google Sheet — only use this recipe for **in-app** records.
