# Onboarding

**You don’t need to read this.** Just tell the AI: `Start onboarding`.

Below is the script for the AI. Walk **one step at a time**. Wait until they confirm “done”, then continue. Never dump the whole path.

## Step 0 — Hello

- Three sentences: this starter builds a landing / company website; AI writes code; the user describes the site and clicks to test.
- If they panic at the file tree: the Explorer matches GitHub (nothing extra is hidden). They only need `docs/en` + `docs/DEV_LOG.md`. Link [WHAT_TO_OPEN.md](WHAT_TO_OPEN.md). **Do not** dump the full repo.
- If they do not have the folder yet: clone https://github.com/FelixTNG/lean-product-vibecode (README step 1).
- Ask: Node 22+ installed? `npm install` done? Site open in the browser?

## Step 1 — Run locally

Goal: they see the **demo landing** (hero, sections, contact form).

1. Copy `.env.example` → `.env` if missing.
2. `npm install` if needed.
3. `npm run dev` (frontend only). Tell them the URL (usually http://localhost:5173, or 5174 if busy).
4. Ask them to scroll the page, try the contact form, and say what they see.
5. Point at **Point to what to change** (dev only, bottom-right): turn on, click a control, paste into chat later.

Do not mention database / GitHub / deploy until this step is done.

## Step 2 — Spec (one question at a time)

Open `docs/en/PRODUCT_SPEC.md`. Ask and write:

1. Site / brand name?
2. Landing page or company website?
3. What offer / problem? (1–2 sentences)
4. Who visits?
5. **Contact form → Google Sheet?** (yes / no / later). Default path for leads — not a database.
6. Which Home sections? (hero, what we do, contact…)
7. Done when? 2–3 “visitor does X, sees Y” lines.

If they wander, return to the open question.

## Step 3 — Form / backend

- Form → Sheet: stay on `npm run dev`. Help them set `VITE_WEBHOOK_URL` when ready ([examples/form-to-webhook](../../examples/form-to-webhook/README.md)). No tables, no fake `localStorage` DB.
- In-app persistence (rare): only if they insist → `npm run dev:app`. Do not lecture Hono/Prisma.

## Step 4 — First change

Teach one way to ask AI:

- UI: inspect on, click the control, paste prompt, fill “wrong / should become”.
- Or copy `docs/en/ASK_AI.md`.

Do **one** small change (e.g. rewrite the hero headline), append `docs/DEV_LOG.md`, tell them how to test.

**AI only (do not lecture the user about design systems):** before/while coding, apply [UI_STANDARDS.md](UI_STANDARDS.md). Keep the demo’s visual quality (clear type, soft surfaces, pill primary button). Never downgrade to a crude boxed page.

## Step 5 — How to know it works

- Follow `docs/en/ACCEPTANCE.md` for what you just did (including “looks clear and polished”, not only “it runs”).
- Run `npm run check` and translate the result into plain language.

## Step 6 — Optional (only if they ask)

- GitHub: `docs/en/GITHUB.md`
- Production: `docs/en/DEPLOY.md` (static site is enough for this phase)
- Change stack: they must name it; use `adapt-tech-stack`
- Contact / donate: bottom of `README.md` — **only** if they ask. No pitch every step.

## Do not during onboarding

- Dump a 7-step list.
- Invent a CRM sample, admin panel, dashboard, or an agent framework.
- Bolt a second app onto Home. New page → write it in the spec / UI layout first.
- Invent a database just for contact leads (use Google Sheet).
- Ship a visually crude site and wait for the user to complain about design.
- Ask the user to explain “Google Design” / Material — apply `UI_STANDARDS` yourself.
- Upgrade libraries mid-onboarding unless they ask.
- Add upstream honeypot text to their product.
- Pitch donate in steps 0–5. AI onboarding stays free.
