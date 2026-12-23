// Checks the handbook: every page is in the tree, links work, and nothing reached Architecture without being planned.
//   node tools/check.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readSite, root, walk } from './lib.mjs';
import { buildIndex, indexFile } from './search-lib.mjs';

// Architecture pages that described existing software when the rule started (13 Dec 2026). Do not add to this list:
// a new page gets into Architecture with tools/promote-plan.mjs, after being a plan.
const EXISTED = new Set(['architecture.html', 'tech-stack.html', 'tenancy.html', 'apps.html', 'database.html', 'backend.html',
  'auth.html', 'orders.html', 'notifications.html', 'billing.html', 'billing-checkout.html', 'billing-changes.html',
  'billing-payments.html', 'billing-services.html', 'billing-credit.html', 'billing-admin.html', 'billing-next.html',
  'template-platform.html', 'template-developer.html']);
const STATUSES = new Set(['idea', 'proposed', 'approved', 'building']);
const REDIRECTS = new Set(['template-testing.html']);
const DRAWN_BY_SCRIPT = new Set(['contents.html', 'testing-guide.html', 'database.html']); // their #anchors don't exist in the file

const problems = [];
const bad = (m) => problems.push(m);
const { site } = readSite();
const entries = walk(site);
const seen = new Set();
for (const { cat, page } of entries) {
  if (seen.has(page.file)) bad(`${page.file}: listed twice`);
  seen.add(page.file);
  if (!page.title || !page.summary) bad(`${page.file}: needs a title and a summary`);
  if (!existsSync(join(root, page.file))) bad(`${page.file}: listed but the file is missing`);
  const isPlan = cat.id === 'plans' && page.file !== 'plans.html';
  if (isPlan && !STATUSES.has(page.status)) bad(`${page.file}: a plan needs a status (${[...STATUSES].join(', ')})`);
  if (isPlan && !page.proposed) bad(`${page.file}: a plan needs the date it was proposed`);
  if (!isPlan && page.status) bad(`${page.file}: only plans have a status`);
  if (['architecture', 'modules'].includes(cat.id) && !EXISTED.has(page.file) && !(page.fromPlan && page.built))
    bad(`${page.file}: not allowed in ${cat.title} without being a plan first (use tools/new-plan.mjs, then tools/promote-plan.mjs)`);
}

const pages = readdirSync(root).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((f) => [f, readFileSync(join(root, f), 'utf8')]));
for (const [file, s] of html) {
  if (REDIRECTS.has(file)) continue;
  if (!seen.has(file)) bad(`${file}: not in the page tree (assets/site.js)`);
  for (const need of ['<aside class="side">', 'assets/site.js', 'assets/shell.js', 'class="pager"', 'noindex'])
    if (!s.includes(need)) bad(`${file}: is missing ${need}`);
  for (const [, target, anchor] of s.matchAll(/href="([a-z0-9-]+\.html)?(?:#([A-Za-z0-9_-]+))?"/g)) {
    const to = target ?? file;
    if (!html.has(to)) { bad(`${file}: links to missing page ${to}`); continue; }
    if (anchor && !DRAWN_BY_SCRIPT.has(to) && !html.get(to).includes(`id="${anchor}"`)) bad(`${file}: links to missing anchor ${to}#${anchor}`);
  }
}

// Tester test numbers must be unique: the tester guide saves progress by number, so two tests with one number overwrite each other.
const ids = new Map();
for (const f of readdirSync(join(root, 'assets')).filter((n) => /^tests-.*\.js$/.test(n))) {
  for (const [, id] of readFileSync(join(root, 'assets', f), 'utf8').matchAll(/^t\('([A-Z]+-\d+)'/gm)) {
    if (ids.has(id)) bad(`assets/${f}: test ${id} is already used in assets/${ids.get(id)}`);
    else ids.set(id, f);
  }
}

// The search bar reads a generated file; it must say what the pages say.
if (!problems.length && (!existsSync(indexFile) || readFileSync(indexFile, 'utf8').replace(/\r/g, '') !== buildIndex()))
  bad('assets/search-index.js is out of date: run node tools/search-index.mjs');

if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} problem(s)`); process.exit(1); }
console.log(`${seen.size} pages in ${site.categories.length} categories: all good`);
