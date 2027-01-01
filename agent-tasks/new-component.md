# Task Guide: Add a New Component

1. Create `components/<Name>.tsx`. Add `"use client"` only if it uses state, effects, refs, or event handlers.
2. Reuse CSS variables from `app/globals.css` so light and dark modes stay consistent.
3. Ensure every interactive element has visible `:focus-visible`, `:hover`, `:active`, and `:disabled` states.
4. Avoid calling `setState` synchronously inside `useEffect`; use `useSyncExternalStore` for client-only snapshots (`localStorage`, `window`).
5. Wrap any motion in `@media (prefers-reduced-motion: no-preference)`.
6. Run `npm run lint` to verify zero errors.
