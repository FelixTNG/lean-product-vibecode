# Lean Product Vibecode

A starter so **people who don’t code** can build a **landing page or company website** with AI.

The more detail you give, the better → the AI writes the code → you try it → tell the AI what to fix.

Vietnamese: [README.vi.md](README.vi.md)

---

## Start here (3 steps)

1. Install [Node.js](https://nodejs.org/) **LTS 22+** and [Cursor](https://cursor.com). Get the repo (step 1 below, or download it and unzip into a project folder).
2. In the AI chat, send: `Start onboarding`
3. Try it in the browser. To edit: turn on **Point to what to change** (box, bottom-right) → click what you want to change → paste into chat.

You don’t need to finish this README. You don’t need TypeScript.

---

## What is this repo?

A frame for vibe-coding a **simple public site** — landing or small company website — not a 2,000-line HTML file, not a CRM, not an admin app.

Default this phase: one responsive page (hero, a few sections, contact form). Leads go to a **Google Sheet**. No spaghetti.

For marketers, founders, ops, and anyone using Cursor / Claude / Windsurf / Copilot / any AI chat.

Built-in demo: **Northwind Landing** (hero + sections + contact form → Sheet). Recipes: [examples/](examples/).

UI/UX checklist (for the AI): [UI_STANDARDS.md](docs/en/UI_STANDARDS.md). Backend rules exist too, but **only as much as you need** — a simple landing does not get a login system.

---

## When **not** to use this

- Native phone apps (iOS / Android stores)
- Heavy auth, many roles, realtime chat/games, or a big team that already has a stack
- You want an admin / CRM / dashboard (out of scope for this phase)
- You want everything in one HTML file

This is for **landing pages and small company sites**. Bigger product apps: name a stack to the AI or pick something else.

---

## What problem does it solve?

Raw vibe-coding: one messy file, the AI invents an admin on the homepage, nobody knows when it’s **done**, the contact form goes nowhere.

This repo bakes in: spec first → AI edits the right spot → checklist “do X, see Y” → form → Google Sheet → a change diary.

---

## Constraints

The AI follows these too:

- Build **your** landing / company site — don’t invent CRM / admin / dashboard
- One job per screen — don’t bolt a second app onto Home
- Contact form → **Google Sheet** by default (webhook URL). Don’t invent a database just for leads
- Need to remember data **inside** the app later → **real** backend (opt-in). The AI follows [BACKEND_STANDARDS.md](docs/en/BACKEND_STANDARDS.md) **only for what you asked** (simple save stays simple — no login/roles unless you said so)
- Site should look clear and polished by default — the AI follows [UI_STANDARDS.md](docs/en/UI_STANDARDS.md); you don’t need to know design jargon
- Change **one** control at a time
- Passwords / keys never go on GitHub or into the UI
- Cursor is optional. GitHub is optional. Switching stack requires a **specific name** (e.g. Laravel)

Before going live: read [SECURITY.md](docs/en/SECURITY.md). AI-written sites still need a look at secrets — MIT does not mean “safe to publish”.

---

## What is Point to what to change?

Not an extension. It’s the **box at the bottom-right** while the site runs on your computer (dev only).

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

You’ll see many files (same as on GitHub). Start with [what to open](docs/en/WHAT_TO_OPEN.md). Not using Cursor? [AI_TOOLS.md](docs/en/AI_TOOLS.md).

---

## 2. Work with the AI

1. Send `Start onboarding` in chat
2. Say what the site is (the AI writes [the spec](docs/en/PRODUCT_SPEC.md)).
3. Try it.
4. Edit with **Point to what to change** or [ASK_AI.md](docs/en/ASK_AI.md).

Be specific: *which section, which spot, what’s wrong, what you want instead.*

---

## 3. Run it yourself (no AI)

```text
cp .env.example .env
npm install
npm run dev
```

Open the link (usually http://localhost:5173). Scroll the landing → try **Send message**.

| You want | Type |
|---|---|
| Landing / company site | `npm run dev` |
| Contact → Google Sheet | put Apps Script URL in `.env` as `VITE_WEBHOOK_URL` ([recipe](examples/form-to-webhook/README.md)) |
| Real in-app database (rare) | `npm run dev:app` |
| Check before going live | `npm run check` |

Go live: [DEPLOY.md](docs/en/DEPLOY.md). GitHub: [GITHUB.md](docs/en/GITHUB.md).

---

## Files you’ll actually use

| Job | Open |
|---|---|
| What the site is | [PRODUCT_SPEC.md](docs/en/PRODUCT_SPEC.md) |
| Ask the AI to change something | [ASK_AI.md](docs/en/ASK_AI.md) |
| Is it done? | [ACCEPTANCE.md](docs/en/ACCEPTANCE.md) |
| UI/UX checklist (AI) | [UI_STANDARDS.md](docs/en/UI_STANDARDS.md) |
| Backend rules (AI, only if you save in the app) | [BACKEND_STANDARDS.md](docs/en/BACKEND_STANDARDS.md) |
| Change diary for your site | [DEV_LOG.md](docs/DEV_LOG.md) |
| Screens / sections | [UI_LAYOUT.md](docs/en/UI_LAYOUT.md) |
| Where leads go | [DATA_SCHEMA.md](docs/en/DATA_SCHEMA.md) |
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
