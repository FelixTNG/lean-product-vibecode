# Lean Product Vibecode

A starter so **people who don’t code** can build a real web tool with AI.

You say what you want → the AI writes → you click → you say what’s wrong.

Tiếng Việt: [README.vi.md](README.vi.md)

---

## Start here (3 steps)

1. Install [Node.js](https://nodejs.org/) **LTS 22+** and [Cursor](https://cursor.com). Get the repo (step 1 below, or [GitHub Desktop](https://desktop.github.com)).
2. In the AI chat, send: `Start onboarding`
3. Try it in the browser. To edit: turn on **Point to what to change** (box, bottom-right) → click the spot → paste into chat.

You don’t need to finish this README. You don’t need TypeScript.

---

## What is this repo?

A frame for vibe-coding a **product** — not a 2,000-line HTML file, not a heavy agent framework.

Default: view / calculate in the browser. Need data to survive closing the laptop? Turn on **real** storage. No spaghetti.

For marketers, ops, founders, and anyone using Cursor / Claude / Windsurf / Copilot / any AI chat. Not a CRM template.

Built-in demo: **Hello Product** (name + number → greeting + double). Recipes for the AI: [examples/](examples/).

---

## When **not** to use this

- Native phone apps (iOS / Android stores)
- Heavy auth, many roles, realtime chat/games, or a big team that already has a stack
- You want everything in one HTML file

This is for **small → medium web tools**. Bigger than that: name a stack to the AI or pick something else.

---

## What problem does it solve?

Raw vibe-coding: one messy file, the AI guesses and breaks something else, nobody knows when it’s **done**, you think data is saved and it isn’t.

This repo bakes in: spec first → AI edits the right spot → checklist “do X, see Y” → a change diary.

---

## Constraints

The AI follows these too:

- Build **your** tool — don’t invent a sample CRM
- View / calculate only → **don’t** invent storage
- Need to remember data → **real** storage
- Change **one** control at a time
- Passwords / keys never go on GitHub or into the UI
- Cursor is optional. GitHub is optional. Switching stack requires a **specific name** (e.g. Laravel)

Before going live: read [SECURITY.md](docs/en/SECURITY.md). AI-written tools still need a look at secrets and access — MIT does not mean “safe to publish”.

---

## What is Point to what to change?

Not an extension. It’s the **box at the bottom-right** while the tool runs on your computer (dev only).

Turn **On** → click the button / field / spot → an AI prompt is copied → paste into chat → fill “wrong now / want instead”.

Or copy a template from [ASK_AI.md](docs/en/ASK_AI.md).

---

## 1. Get it on your computer

Repo: [github.com/FelixTNG/lean-product-vibecode](https://github.com/FelixTNG/lean-product-vibecode)

**Easy:** [GitHub Desktop](https://desktop.github.com) → **File → Clone repository → URL** → paste the link → **Clone** → **Open in Cursor**.

**Or:** **Code → Download ZIP** → unzip → Cursor → **File → Open Folder**.

**Or terminal:**

```bash
git clone https://github.com/FelixTNG/lean-product-vibecode.git
```

Already have the folder open in Cursor? Skip this.

The left tree is small on purpose: [what to open](docs/en/WHAT_TO_OPEN.md). Not using Cursor? [AI_TOOLS.md](docs/en/AI_TOOLS.md).

---

## 2. Work with the AI

1. Say what the tool does (the AI writes [the spec](docs/en/PRODUCT_SPEC.md)).
2. Try it.
3. Edit with **Point to what to change** or [ASK_AI.md](docs/en/ASK_AI.md).

Be specific: *which screen, which spot, what’s wrong, what you want instead.*

---

## 3. Run it yourself (no AI)

```text
cp .env.example .env
npm install
npm run dev
```

Open the link (usually http://localhost:5173). Type a name + number → **Calculate**.

| You want | Type |
|---|---|
| View / calculate | `npm run dev` |
| Save data | `npm run dev:app` |
| See saved data | `npm run db:studio` |
| Check before going live | `npm run check` |

Should data survive closing the laptop? Yes → ask the AI to turn on saving. No → just `npm run dev`.

Go live: [DEPLOY.md](docs/en/DEPLOY.md). GitHub: [GITHUB.md](docs/en/GITHUB.md).

---

## Files you’ll actually use

| Job | Open |
|---|---|
| What the tool does | [PRODUCT_SPEC.md](docs/en/PRODUCT_SPEC.md) |
| Ask the AI to change something | [ASK_AI.md](docs/en/ASK_AI.md) |
| Is it done? | [ACCEPTANCE.md](docs/en/ACCEPTANCE.md) |
| Change diary for your tool | [DEV_LOG.md](docs/DEV_LOG.md) |
| Screens | [UI_LAYOUT.md](docs/en/UI_LAYOUT.md) |
| What gets saved | [DATA_SCHEMA.md](docs/en/DATA_SCHEMA.md) |
| Go live | [DEPLOY.md](docs/en/DEPLOY.md) |
| GitHub | [GITHUB.md](docs/en/GITHUB.md) |
| Don’t leak passwords | [SECURITY.md](docs/en/SECURITY.md) |

Want a different tech? Name it clearly to the AI. Contributing to this starter: [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Contact & donate

**Tú (Felix) Nguyễn** · [GitHub](https://github.com/FelixTNG) · [Telegram](https://t.me/felixtunguyen)

If this repo saved you time or made you more productive, you can buy me a coffee at:

- Vietnam: message [Telegram](https://t.me/felixtunguyen)
- International: [GitHub Sponsors](https://github.com/sponsors/FelixTNG)
