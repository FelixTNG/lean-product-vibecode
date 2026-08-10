# Lean Product Vibecode

A starter so **people who don’t code** can build a real web tool with AI.

You say what you want → the AI writes → you click → you say what’s wrong. You don’t need TypeScript.

Tiếng Việt: [README.vi.md](README.vi.md)

---

## What is this repo?

A frame for vibe-coding a **product** — not a 2,000-line `index.html`, not a heavy agent framework.

Default: view / calculate in the browser. Need data to survive closing the laptop? Then turn on **real** storage. No spaghetti.

For marketers, ops, founders, and anyone using Cursor / Claude / Windsurf / Copilot / any AI chat. Not a CRM template.

---

## What problem does it solve?

Raw vibe-coding usually means:

- One messy file — you can’t tell what to change
- The AI guesses “that button looks bad” and breaks something else
- Nobody knows when the tool is **done**
- You think data is saved — close the laptop and it’s gone, or it was fake storage

This repo bakes in: write the spec first → AI edits the right spot → checklist “do X, see Y” → a change diary so the next edit can find the same files.

---

## Constraints

So the tool doesn’t rot. The AI follows these too:

- Build **your** tool — don’t invent a sample CRM / marketing app
- View / calculate only → **don’t** invent storage
- Need to remember data → **real** storage (not fake browser memory)
- Change **one** control at a time — don’t rewrite the whole page for one button
- Passwords / keys never go on GitHub or into the UI
- Cursor is optional. GitHub is optional. Switching stack (e.g. Laravel) requires a **specific name**

---

## How it helps

- **Less AI guessing:** spec + [how to ask](docs/en/ASK_AI.md) + **Point to what to change**
- **Fewer scary files:** the left tree is small on purpose — [what to open](docs/en/WHAT_TO_OPEN.md)
- **Two clear modes:** view / calculate = `npm run dev`. Remember data = `npm run dev:app`
- **Know when it’s done:** [checklist](docs/en/ACCEPTANCE.md) + `npm run check` (green = OK)
- **Edits don’t get lost:** [your tool’s diary](docs/DEV_LOG.md) — not this starter’s changelog

First time: tell the AI `Start onboarding`. You don’t need to finish this README.

---

## 1. Get it on your computer

Install [Node.js](https://nodejs.org/) **LTS 22+** and [Cursor](https://cursor.com).

Repo: [github.com/FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

**Easy:** [GitHub Desktop](https://desktop.github.com) → **File → Clone repository → URL** → paste the repo link → **Clone** → **Open in Cursor**.

**Or:** **Code → Download ZIP** → unzip → Cursor → **File → Open Folder**.

**Or terminal:**

```bash
git clone https://github.com/FelixTNG/lean-product-vibecode.git
```

Already have the folder open in Cursor? Skip this.

---

## 2. Say one sentence

In the AI chat, send:

> Start onboarding

The AI asks one thing at a time. You answer.

Not using Cursor? [docs/en/AI_TOOLS.md](docs/en/AI_TOOLS.md).

---

## 3. How you work with the AI

1. Say what the tool does (the AI writes [the spec](docs/en/PRODUCT_SPEC.md)).
2. Try it in the browser.
3. To change something: turn on **Point to what to change** → click it → paste into chat. Or copy [docs/en/ASK_AI.md](docs/en/ASK_AI.md).

Be specific: *which screen, which spot, what’s wrong, what you want instead.*

---

## 4. Run it yourself (no AI)

```text
cp .env.example .env
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173). Type a name + number → **Calculate**.

| You want | Type |
|---|---|
| View / calculate | `npm run dev` |
| Save data | `npm run dev:app` |
| See saved data | `npm run db:studio` |
| Check before going live | `npm run check` |

Should data still be there after you close the laptop? Yes → ask the AI to turn on saving. No → just `npm run dev`.

Go live: [docs/en/DEPLOY.md](docs/en/DEPLOY.md). GitHub: [docs/en/GITHUB.md](docs/en/GITHUB.md).

---

## Files you’ll actually use

| Job | Open |
|---|---|
| What the tool does | [docs/en/PRODUCT_SPEC.md](docs/en/PRODUCT_SPEC.md) |
| Ask the AI to change something | [docs/en/ASK_AI.md](docs/en/ASK_AI.md) |
| Is it done? | [docs/en/ACCEPTANCE.md](docs/en/ACCEPTANCE.md) |
| Change diary for your tool | [docs/DEV_LOG.md](docs/DEV_LOG.md) |
| Screens | [docs/en/UI_LAYOUT.md](docs/en/UI_LAYOUT.md) |
| What gets saved | [docs/en/DATA_SCHEMA.md](docs/en/DATA_SCHEMA.md) |
| Go live | [docs/en/DEPLOY.md](docs/en/DEPLOY.md) |
| GitHub | [docs/en/GITHUB.md](docs/en/GITHUB.md) |
| Don’t leak passwords | [docs/en/SECURITY.md](docs/en/SECURITY.md) |

Want a different tech (e.g. Laravel)? Name it clearly to the AI. Contributing to this starter: [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Contact & donate

**Tú (Felix) Nguyễn** · [GitHub](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen)

If this repo saved you time or made you more productive, you can buy me a coffee at:

- Vietnam: message [Telegram](https://t.me/felixtunguyen)
- International: [GitHub Sponsors](https://github.com/sponsors/FelixTNG)
