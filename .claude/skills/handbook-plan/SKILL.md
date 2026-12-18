---
name: handbook-plan
description: Add or update a plan in the StoreEase handbook (the public documentation), or move a built plan into its Architecture section. Use when a developer or designer says they have an idea, wants to "plan" a feature, "add a plan", "write this up in the handbook", change a plan's status, or says a planned feature is now built.
argument-hint: '[your idea, or: <plan> is built]'
---

# Plan in the handbook

StoreEase plans before it builds. A plan is a page in the `storeease-handbook` repository; it moves to Architecture only once the code is merged. The person using this may be a designer: ask and answer in plain words.

## Before you start

You are in the handbook repository; run everything from its root. Read `CLAUDE.md`. If `git status` is clean, `git switch main && git pull` and branch from there (`plan/<short-name>`). If there is someone's uncommitted work, stop and ask.

The code lives in the private sibling repos (`../storeease-backend`, `../storeease-frontend` and so on). Clone one you need with `gh repo clone StoreEase-Dev/<name> ../<name>`. If the person has no access, say that you could not check what exists.

Which job is it? **Add a plan** (default), **change a plan**, or **move a built plan**.

## Add a plan

1. **Check it is new.** Look through the Plans and Architecture entries in `assets/site.js`. If a plan or page already covers it, change that one instead and say so.
2. **Ask only what you cannot work out**, a few questions at once, each with your recommendation: what problem and for whom; what the person would see and do; what is left out; anything about money, wording or personal data.
3. **Check what exists** before describing changes: the code in the sibling repos. Never describe something as built from memory.
4. **Create the page:** `node tools/new-plan.mjs plan-<short-name> "Title" "One sentence."` (run in the handbook folder).
5. **Write it.** Replace every `TODO`, keeping the sections: Why, How it would work, What changes (with how each part is checked), Questions to answer, Not included. Short sentences; explain any technical word. Use only the handbook's existing blocks (`flow`, `grid`/`card`, `tbl`, `callout`); a simple mock-up as HTML or inline SVG is welcome for a design idea. **Always make it interactive and add diagrams** (owner's standing rule): a `flow` or inline SVG of how it works, and at least one small demo (switch, slider, buttons) where it helps; copy `plan-homepage-plans.html` (demos use `assets/billing.css` and `assets/billing.js`).

## Change a plan

Edit its page. To change its status, set `status` for that page in `assets/site.js` to `idea`, `proposed`, `approved` or `building`. **Only the owner approves:** set `approved` only when the person says the owner has.

## Move a built plan

1. It must already be a plan. If it is not, say that it has to be written as a plan first and offer to do that. Do not create an architecture page directly, and never add to the `EXISTED` list in `tools/check.mjs`.
2. Confirm in the code on `main` of the relevant repo that it is really merged. If only part is, move nothing: update the plan to say what is built and what is not.
3. `node tools/promote-plan.mjs plan-<name>.html architecture|modules [parent-page.html]`.
4. Rewrite the page to describe what exists (no "would", no open questions), and correct any page it changes. If it changed the API or database, run `tools/update-reference.py` (see the handbook README). If it added tests or setup steps, check `assets/tests-*.js` and `setup.html`.

## Finish

1. `node tools/search-index.mjs`, then `node tools/check.mjs` must pass.
2. **The handbook is public.** Reread the change for passwords, keys, account numbers, names of customers or anything not meant for strangers.
3. Show the person the page (give them the file path to open) and a short summary.
4. When they are happy: commit, push the branch and open a pull request with `gh pr create`. Never push to `main` and never merge: the owner reviews and merges, and then the page is on https://storeease-dev.github.io/storeease-handbook/.
