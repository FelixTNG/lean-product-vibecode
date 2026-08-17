# Where do leads go?

Default: **Google Sheet** via the contact form webhook (`VITE_WEBHOOK_URL`). Nothing is stored in an app database.

Write here what each form row should contain, in plain words:

- [e.g. full name]
- [e.g. email]
- [e.g. message]
- [e.g. submitted at]

Recipe: [examples/form-to-webhook](../../examples/form-to-webhook/README.md).

## In-app database (rare)

Only if the user later needs data inside the product (not just Sheet leads), tick this and run `npm run dev:app`:

- [ ] We need in-app save / edit / delete

Then list fields here. The AI turns them into storage. You don’t need SQL.

AI: follow [BACKEND_STANDARDS.md](BACKEND_STANDARDS.md) when implementing.
