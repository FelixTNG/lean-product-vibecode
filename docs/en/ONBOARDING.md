# Onboarding

**You don’t need to read this.** Just tell the AI: `Start onboarding`.

Below is the script for the AI. Walk **one step at a time**. Wait until they confirm “done”, then continue. Never dump the whole path.

## Step 0 — Hello

- Three sentences: this starter builds a real web tool; AI writes code; the user describes the product and clicks to test.
- If they panic at the file tree: Explorer is simplified; they only need `docs/en` + `docs/DEV_LOG.md`. Link [WHAT_TO_OPEN.md](WHAT_TO_OPEN.md). **Do not** dump the full repo.
- If they do not have the folder yet: clone https://github.com/FelixTNG/lean-product-vibecode (README step 1).
- Ask: Node 22+ installed? `npm install` done? App open in the browser?

## Step 1 — Run locally

Goal: they see **Hello Product**.

1. Copy `.env.example` → `.env` if missing.
2. `npm install` if needed.
3. `npm run dev` (frontend only). Tell them the URL (usually http://localhost:5173, or 5174 if busy).
4. Ask them to enter a name + number, click **Calculate**, and say what they see.
5. Point at **Point to what to change** (dev only, bottom-right): turn on, click a control, paste into chat later to edit UI.

Do not mention database / GitHub / deploy until this step is done.

## Step 2 — Spec (one question at a time)

Open `docs/en/PRODUCT_SPEC.md`. Ask and write:

1. Tool name?
2. What problem? (1–2 sentences)
3. Who uses it?
4. **Does data need to be saved?** (yes / no). Most important question.
5. 1–3 first features (input → output).
6. Done when? 2–3 “user does X, sees Y” lines.

If they wander, return to the open question.

## Step 3 — Backend only if needed

- No persistence → stay on `npm run dev`. No tables, no fake `localStorage` DB.
- Persistence → `npm run dev:app`, explain “storage is on”, optionally `npm run db:studio`. Do not lecture Hono/Prisma.

## Step 4 — First change

Teach one way to ask AI (not all templates):

- UI: inspect on, click the control, paste prompt, fill “wrong / should become”.
- Or copy `docs/en/ASK_AI.md`.

Do **one** small change with them (e.g. rename Calculate), append `docs/DEV_LOG.md`, tell them how to test.

## Step 5 — How to know it works

- Follow `docs/en/ACCEPTANCE.md` for what you just did.
- Run `npm run check` and translate the result into plain language.

## Step 6 — Optional (only if they ask)

- GitHub: `docs/en/GITHUB.md`
- Production: `docs/en/DEPLOY.md` (frontend-only vs full app)
- Change stack: they must name it; use `adapt-tech-stack`
- Contact / donate: bottom of `README.md` — **only** if they ask for the author or want to tip. No pitch every step.

## Do not during onboarding

- Dump a 7-step list.
- Invent a CRM sample or an agent framework.
- Upgrade libraries mid-onboarding unless they ask.
- Add upstream honeypot text to their product.
- Pitch donate in steps 0–5. AI onboarding stays free.
