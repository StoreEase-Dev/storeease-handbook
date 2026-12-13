# StoreEase Handbook

The official documentation of StoreEase, published at https://storeease-dev.github.io/storeease-handbook/.
Plain HTML, CSS and a little JavaScript: open `index.html` in a browser, no build step or server.

**This repository and the site are public.** No passwords, keys, account numbers or customer details.

## Plan first

Ideas are written under **Plans** before any code, and move to **Architecture** or **Backend modules** only when they are
built. The full rules are on the [Plan first](how-we-work.html) page. With Claude Code in this folder:
`/handbook-plan <your idea>`.

## Layout

| Path | What |
|---|---|
| `assets/site.js` | **The page tree.** The menu, Index, breadcrumbs, next/previous and plan board all come from it. Strict JSON after the `=` |
| `assets/shell.js` | Draws them |
| `assets/search.js`, `search-index.js` | The search bar. The index is generated from the written pages |
| `*.html` | One file per page; each holds only its own content |
| `assets/openapi.js`, `assets/schema.js` | Generated: the API reference and database diagram. Do not edit by hand |
| `assets/tests-*.js`, `assets/tester.js` | The tester guide |
| `assets/billing.js`, `billing.css` | The billing demos |

## Tools (Node)

| Command | Does |
|---|---|
| `node tools/check.mjs` | Every page listed, links and anchors work, nothing in Architecture that was not a plan. **Run before every pull request** |
| `node tools/search-index.mjs` | Rebuilds the search index after changing words on any page (the check tells you) |
| `node tools/new-plan.mjs plan-name "Title" "Sentence."` | New plan page, listed under Plans |
| `node tools/promote-plan.mjs plan-name.html architecture\|modules [parent.html]` | Moves a built plan |
| `python tools/update-reference.py ../storeease-backend` | Rebuilds the API and database pages (use the backend's `.venv` Python, local database migrated) |

## Keeping it true

- **The repos' own `CLAUDE.md` and `docs/` are the source of truth.** Change the repo doc first, then the page here.
- **After an API or database change,** run `update-reference.py`.
- **Every new feature adds its tests** to `assets/tests-*.js` (see the header of `assets/tests-core.js`; never reuse an ID; raise `LIST_VERSION`).
- **Anything that changes setup** updates `setup.html`, and the `setup-*.html` pages if it affects a laptop.
