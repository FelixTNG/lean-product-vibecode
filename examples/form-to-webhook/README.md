# Recipe: send a form somewhere else

This is *sending out* (Sheet / Make / n8n), not storage inside the tool.

1. Paste the receive URL into `.env` (`VITE_WEBHOOK_URL`). Leave empty if you have no URL yet.
2. Tell the AI: when the form is submitted, call that URL.
3. Secret tokens: **don’t** put them in the browser `.env` — ask the AI to keep them on the server.
4. Done when: you click send → Sheet / Make gets a new row.
