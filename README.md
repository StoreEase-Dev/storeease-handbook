# StoreEase Handbook

A visual, multi-page overview of StoreEase for partners, developers and whoever runs it. Plain HTML + one CSS file:
open `index.html` in a browser, no build step or server needed (fonts load from Google Fonts when online).

| Page | Covers |
|---|---|
| `index.html` | What StoreEase is, who uses it, the four repos, where things stand |
| `product.html` | A store's life, order statuses, features for owners, shoppers and the team |
| `pricing.html` | Plans, add-ons, trial / grace / suspension timeline, instant vs Razorpay mode |
| `billing.html`, `billing-*.html` | **Planned:** the new billing system in 8 linked pages: overview, plans and checkout, changing and cancelling, payments and price changes, services and quotes, coupons and credit, super admin, tax and next steps (interactive; shared `assets/billing.css` and `billing.js`; source of truth: the private `storeease-context` repo, `plans/billing-v2.md`) |
| `testing-guide.html` | **For testers:** every scenario with a stable ID, step-by-step instructions, what you should see, a glossary that explains each technical word where it is used, and a **save file** (download your progress, load it next time, with a comment per test). Data lives in `assets/tests-*.js`, the page logic in `assets/tester.js` |
| `device-setup.html` | **For testers:** setting up a computer and phone for testing (browser, email plus-addresses, folders, addresses, private windows, screenshots, practice save) |
| `template-developer.html` | For developers: how to create, check and release a template (steps, the kinds of setting, rules, what each failing check means) |
| `template-platform.html` | **In build:** the template platform: owner editor, frozen versions, Private templates, plans, the SDK and how a shop loads a template, the developer skill, build plan (source of truth: the private `storeease-context` repo, `plans/template-platform.md`) |
| `brand-colours.html` | **Proposal for review:** colour schemes for templates: suggestions from the shop's logo, template recipes, readability checks, the approval test (with a demo); source of truth: the private `storeease-context` repo, `plans/brand-colours.md` |
| `google-login.html` | **Planned:** Continue with Google for owners and staff: how it works (with a demo), what changes, safety, decisions (source of truth: the private `storeease-context` repo, `plans/google-login.md`) |
| `architecture.html` | The five websites, the AWS diagram, why every app calls `/api` on its own host |
| `tenancy.html` | How stores are kept apart (RLS), DB roles, logins, the login hand-over, staff roles |
| `apps.html` | Frontend apps and packages, templates, brand and design rules |
| `backend.html` | API areas, data groups, background loops, emails, conventions, speed, tests |
| `setup.html` | Setting up StoreEase from scratch, e.g. in a new AWS account: every step in order, plus test data. **Any change that affects setup updates this page in the same change** |
| `deploy.html` | The Deploy workflow, the server, everyday commands, costs, first-deploy lessons |
| `local.html` | Running everything on a laptop, the dev gateway, test data, checks |
| `decisions.html` | Key decisions with their ids, open items, deliberately deferred work |
| `glossary.html` | Business, technical and AWS terms in plain language |

**Source of truth:** the repos' own `CLAUDE.md` and `docs/`. This handbook summarises them as of 11 Nov 2026 (round 3: shop payments, returns and replacements). When a
decision or behaviour changes, update the repo doc first, then the matching page here.

**Tests are kept current:** every new feature or changed behaviour adds its tests to `assets/tests-*.js` in the same change (the header of `assets/tests-core.js` explains how; never reuse or renumber an ID; raise `LIST_VERSION`).

**Editing:** each page is self-contained HTML sharing `assets/handbook.css` (brand tokens from
`storeease-global/src/styles/tokens.css`) and the same left-hand page list. To add a page, copy one, then add its link
to the page list in every file.
