// Moves a built plan out of Plans into Architecture or Backend modules.
//   node tools/promote-plan.mjs plan-name.html architecture|modules [parent-page.html]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fail, nice, readSite, root, today, walk, writeSite } from './lib.mjs';
import { buildIndex, indexFile } from './search-lib.mjs';

const [file, catId, parentFile] = process.argv.slice(2);
if (!file || !['architecture', 'modules'].includes(catId)) fail('Usage: node tools/promote-plan.mjs plan-name.html architecture|modules [parent-page.html]');

const data = readSite();
const found = walk(data.site).find((e) => e.page.file === file);
if (!found || found.cat.id !== 'plans' || file === 'plans.html') fail(`${file} is not a plan. Only something that was planned first can move to the architecture.`);
const cat = data.site.categories.find((c) => c.id === catId);
const parent = parentFile ? cat.pages.find((p) => p.file === parentFile) : null;
if (parentFile && !parent) fail(`${parentFile} is not a top page in "${cat.title}".`);

const from = found.parent ? found.parent.sub : found.cat.pages;
from.splice(from.indexOf(found.page), 1);
const { status, proposed, ...page } = found.page;
Object.assign(page, { fromPlan: proposed, built: today() });
if (parent) (parent.sub ??= []).push(page); else cat.pages.push(page);
writeSite(data);

const path = join(root, file);
const html = readFileSync(path, 'utf8')
  .replace(/<span class="eyebrow">.*?<\/span>/, `<span class="eyebrow">${cat.title} · built ${nice(today())}</span>`)
  .replace(/<footer class="foot">.*?<\/footer>/s, `<footer class="foot">Built from a plan proposed ${nice(proposed)}. When this page and a repository disagree, the repository wins.</footer>`);
writeFileSync(path, html);
writeFileSync(indexFile, buildIndex());
console.log(`Moved ${file} to ${cat.title}. Now rewrite it to say what EXISTS (drop questions and "would"), update any page it changes, then run: node tools/check.mjs`);
