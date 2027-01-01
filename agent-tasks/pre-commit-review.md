# Task Guide: Pre-Commit Review

1. Run `npm run lint` and confirm **0 errors** in `app/`, `components/`, and `lib/`.
2. Run `npm run build` and confirm clean TypeScript checks and static prerendering.
3. Verify affected routes in the browser in **light** and **dark** modes at `360px`, `768px`, and `1280px`.
4. Confirm keyboard focus (`Tab` / `Enter` / `Space`) and reduced-motion behavior.
5. Check `git status` and `git diff` to ensure no unintended edits (especially to `temp/` or `localStorage` keys).
6. Commit with a clear, scoped message and push to `main`.
