# UI standards (this phase)

For **AI** (and curious humans). Users do not need to read this.

**Implement with Tailwind + this repo’s CSS tokens only.** Do **not** install [Material Web](https://m3.material.io/develop/web) packages. Do **not** copy Material docs into the repo.

Inspiration (principles only — color roles, type scale, tonal surfaces, motion):

- [Google Design](https://design.google/)
- [Material Design 3](https://m3.material.io/) — web overview: [m3.material.io/develop/web](https://m3.material.io/develop/web)

Map those ideas onto `primary` / `surface` / `on-surface` / `outline` in `src/index.css`. The live Northwind demo is the **minimum visual bar**.

## Hierarchy

- First viewport: brand + one headline + one short supporting line + one CTA group. No stats/schedules/promo chips in the hero.
- One job per section: one headline, usually one short supporting sentence.
- Brand visible as a hero-level signal, not only a tiny nav label.

## Layout & space

- Mobile-first; readable at ~375px; no horizontal scroll.
- Generous spacing. Prefer air over dense cards.
- Soft tonal surfaces + light elevation over heavy borders.
- Form may sit on a raised surface; content sections usually stay flat.

## Type & color

- Google-adjacent sans (e.g. Google Sans Flex) for UI + display — not Inter/Roboto/Arial alone.
- Scale: hero ~`text-5xl`/`text-6xl`, section ~`text-3xl`/`text-4xl`, body `text-lg`.
- Use starter tokens — Material-like primary blue, not purple-on-white clichés.
- High contrast; soft variant for supporting copy only.

## Controls

- Primary: filled pill (`rounded-full`) + soft elevation.
- Secondary: outlined / tonal pill.
- Inputs: `rounded-xl`, clear focus ring, visible labels always.

## Motion

- 2–3 intentional motions max. Material-like easing: `cubic-bezier(0.2, 0, 0, 1)`.

## Forms (contact → Sheet)

- Visible labels (not placeholder-only).
- Plain-language errors; clear success / “no Sheet URL yet”.
- Tap targets ≥ ~44px on mobile.

## Don’t

- Admin / dashboard on the public home.
- Floating badges on the hero; competing CTAs in the first viewport.
- Fake AI glow, neon, emoji chrome.
- Ask the user what “Material” or “Google Design” means — apply this file yourself.

When unsure: fewer elements, clearer type, softer surfaces.
