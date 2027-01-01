<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Guide (`find-my-skill`)

### Purpose
Student-focused skill discovery platform featuring a 6-question interest quiz, top-3 skill recommendations, and a step-by-step learning roadmap tracker persisted in `localStorage`.

### Stack
- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`)
- **UI:** React `19.3.1`, TypeScript `5` (strict mode)
- **Styling:** Tailwind CSS `4.3.3` + Stitch **Warmer Peach** CSS tokens (`app/globals.css`)
- **Fonts:** `DM_Sans` + `JetBrains_Mono` via `next/font/google`

### Key Folders
- `app/` — Routes (`/`, `/find-my-skill`, `/learning-path`), `layout.tsx`, `template.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `icon.svg`, `globals.css`
- `components/` — `Navbar`, `Footer`, `SkillGrid`, `QuizClient`, `LearningPathClient`, `ScrollReveal`, `Toast`
- `lib/skills.ts` — Typed `skills` and `questions` data plus URL helpers
- `agent-tasks/` — Step-by-step guides for adding pages, components, and running pre-commit reviews
- `temp/` — Original HTML/CSS/JS and Stitch design references (keep untouched)

### How to Run
- `npm run dev` — Start local dev server (`http://localhost:3000`)
- `npm run lint` — Run ESLint (`core-web-vitals` + `typescript`)
- `npm run build` — Verify production compilation and prerendering

### Style Rules
- Use semantic CSS variables from `app/globals.css` (`--primary`, `--secondary`, `--surface`, `--text`, `--border`) so both light and dark modes work automatically.
- Keep animations wrapped in `@media (prefers-reduced-motion: no-preference)`.
- Preserve visible `:focus-visible` outlines and `aria-*` attributes on interactive controls.
- Use `useSyncExternalStore` for client-only `localStorage` reads to avoid `react-hooks/set-state-in-effect` and hydration mismatches.

### What Not to Touch
- Do not edit or remove the `nextjs-agent-rules` / `nextjs-agent-upgrade` blocks above.
- Do not delete `temp/` unless explicitly requested.
- Do not change existing `localStorage` keys (`selectedSkill`, `completed_<id>`, `theme`).
