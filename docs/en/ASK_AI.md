# Ask the AI to change something

Fast way: with the site running on your computer → **Point to what to change** box (bottom-right, not an extension) → turn On → click the spot → paste into chat → fill the last two lines.

Or copy a box below. Attach a screenshot if you have one.

## Change how it looks

```text
Screen / section: [ ]
What: [button name / what you see]
Wrong now: [ ]
Want instead: [ ]
Follow docs/en/UI_STANDARDS.md
```

## Change how it works (form / Sheet)

```text
Feature: [e.g. contact form → Google Sheet]
I did: [ ]
I saw (wrong): [ ]
I want to see: [ ]
```

## Add a section or page

Update [PRODUCT_SPEC.md](PRODUCT_SPEC.md) and [UI_LAYOUT.md](UI_LAYOUT.md) first (name it and its one job). Then:

```text
I updated the product spec. Please add: [name].
Own section or page — not under an admin block on Home.
Follow docs/en/UI_STANDARDS.md
Tell me how to try it.
```

## Wire form → Google Sheet

```text
Help me send the contact form to my Google Sheet.
Use VITE_WEBHOOK_URL. Don’t invent a database or admin.
Point me to examples/form-to-webhook if needed.
```

## Remove something

```text
Remove feature: [name].
Don’t break anything else. Tell me how to check.
```
