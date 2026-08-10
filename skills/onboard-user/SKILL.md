---
name: onboard-user
description: Walks a non-tech user through first-time setup one step at a time. Use when the user says bắt đầu, onboarding, hướng dẫn, getting started, mới clone, first run, or has not filled the product spec yet.
---

# Onboard user

Follow `docs/vi/ONBOARDING.md` if the user writes Vietnamese, otherwise `docs/en/ONBOARDING.md`.

## Rules

- One step at a time. Never paste the full 7-step path.
- After each step, wait: they confirm “xong” / “done” or answer the question.
- Speak product language. Do not explain TypeScript, Hono, or Prisma internals.
- Do not dump the file tree. If they fear “too many files”, point to `docs/vi/BAN_CHI_CAN_NHIN.md` / `docs/en/WHAT_TO_OPEN.md`.
- Prefer doing setup for them (copy `.env`, run install/dev) over telling them to type commands.
- If they already finished a step, skip it.
- After spec answers, write them into `docs/vi/PRODUCT_SPEC.md` or `docs/en/PRODUCT_SPEC.md`.
- If persistence is no: keep `npm run dev`. If yes: `npm run dev:app`.
- First UI/logic change goes through `skills/change-feature/SKILL.md` + `docs/DEV_LOG.md`.
- GitHub and deploy are optional and only after they ask.
- Do not pitch donate during steps 0–5. If they ask how to contact the author or tip, point once to the bottom of `README.vi.md` / `README.md`.

## Start message (adapt language)

Ask only:

1. Did Hello Product already open in the browser?
2. Which language should we use for the spec (Vietnamese or English)?

Then continue from the first unfinished onboarding step.
