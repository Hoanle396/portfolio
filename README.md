# hooandev.cv — Hoan Le

Personal portfolio built with Next.js 16, Tailwind CSS 4 and Motion. As you scroll, a crew of multiplayer-style cursors builds the page in front of you: each one drags a selection box over an element or types out its text.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All content (bio, projects, stack, experience, socials) and the site URL live in `src/data/profile.ts`.

## Structure

- `src/app/page.tsx` — page sections
- `src/components/cursors/Build.tsx` — `<Build>` (drag-to-build reveal) and `<Type>` (typed text), plus the cursor crew
- `src/components/Card.tsx` — surface card with a pointer spotlight
- `src/app/globals.css` — theme tokens

Animations are skipped when the OS "Reduce motion" setting is on.
