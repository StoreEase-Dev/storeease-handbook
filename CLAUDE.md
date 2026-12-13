# StoreEase handbook

The official, **public** documentation. Read `README.md` first.

- Never push to `main`; open a pull request. No secrets, keys, account ids or customer data, ever.
- New ideas go under Plans (the `/handbook-plan` skill, or `tools/new-plan.mjs`). Nothing is added straight to Architecture or Backend modules: it is a plan first, then moved with `tools/promote-plan.mjs` once the code is merged. Never add to the `EXISTED` list in `tools/check.mjs`.
- The menu, Index and next/previous links come from `assets/site.js`. Do not hand-write them in pages.
- Keep the existing page style: `header.top`, `section` with `sec-head`, `card`, `flow`, `tbl`, `callout`. Plain language.
- After changing words on a page run `node tools/search-index.mjs`, then `node tools/check.mjs` before committing.
