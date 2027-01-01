# Task Guide: Add a New Page

1. Create `app/<route>/page.tsx`.
2. Export `metadata: Metadata` with a clear `title` and `description`.
3. Include exactly one `<h1>` on the page and follow `h1 → h2 → h3` order.
4. Add `app/<route>/error.tsx` (client component with `reset()`) and `loading.tsx` if the page loads data or uses `<Suspense>`.
5. If the route uses `useSearchParams()`, wrap the client component in `<Suspense>`.
6. Link the page in `components/Navbar.tsx` and apply `className="active"` + `aria-current="page"`.
7. Run `npm run lint` and `npm run build` before committing.
