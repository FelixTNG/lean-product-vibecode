# Recipe: contact form → Google Sheet

Simplest path for non-tech users. Leads land in a Sheet. No app database.

## 1. Make a Sheet

1. Create a Google Sheet. Row 1 headers, e.g. `name` | `email` | `message` | `submittedAt`
2. **Extensions → Apps Script**
3. Paste a small script that accepts a POST JSON body and appends a row (ask the AI to generate it if you prefer).
4. **Deploy → New deployment → Web app**
   - Execute as: Me
   - Who has access: Anyone
5. Copy the web app URL.

## 2. Put the URL in `.env`

```text
VITE_WEBHOOK_URL=https://script.google.com/macros/s/…. /exec
```

Restart `npm run dev` after saving `.env`.

## 3. Wire the form

Tell the AI: *contact form should POST JSON to `VITE_WEBHOOK_URL` (Sheet).* Do **not** invent admin or a database for this.

## 4. Done when

Fill the form → **Send message** → a new row appears in the Sheet.

## Notes

- The browser-visible `VITE_*` URL is a public Apps Script endpoint you chose to open. Don’t put secret API keys in `VITE_*`.
- Make / n8n also work the same way: any HTTPS URL that accepts POST JSON.
- If `VITE_WEBHOOK_URL` is empty, the site should say so clearly — not crash.
