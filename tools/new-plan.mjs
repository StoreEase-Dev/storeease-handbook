// Creates a plan page and lists it under Plans.
//   node tools/new-plan.mjs plan-short-name "Title" "One sentence: what it is."
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { esc, fail, nice, readSite, root, today, writeSite } from './lib.mjs';
import { buildIndex, indexFile } from './search-lib.mjs';

const [name, title, summary] = process.argv.slice(2);
if (!name || !title || !summary) fail('Usage: node tools/new-plan.mjs plan-short-name "Title" "One sentence: what it is."');
if (!/^plan-[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail('The name must look like plan-banner-photo (small letters, digits, hyphens).');
const file = `${name}.html`;
if (existsSync(join(root, file))) fail(`${file} already exists. Edit it instead.`);

const date = today();
writeFileSync(join(root, file), `<!doctype html>
<html lang="en-IN">
<head>
<meta name="robots" content="noindex, nofollow">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)} · StoreEase Handbook</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Manrope:wght@400;500;600;700;800&family=Caveat:wght@700&display=swap">
<link rel="stylesheet" href="assets/handbook.css">
</head>
<body>
<div class="frame">
<aside class="side"></aside>
<main>
<header class="top">
  <span class="eyebrow">Plans · proposed ${nice(date)}</span>
  <h1>${esc(title)}</h1>
  <p class="lead">${esc(summary)}</p>
</header>

<section>
  <div class="sec-head"><h2>Why</h2></div>
  <div class="prose"><p>TODO: the problem, who has it and what they do today.</p></div>
</section>

<section>
  <div class="sec-head"><h2>How it would work</h2></div>
  <div class="flow">
    <div class="step"><b>TODO step one</b><span>What the person does</span></div><span class="arr">→</span>
    <div class="step g"><b>TODO result</b><span>What they get</span></div>
  </div>
</section>

<section>
  <div class="sec-head"><h2>What changes</h2></div>
  <div class="tbl"><table>
    <thead><tr><th>Part</th><th>Work</th><th>How we check it</th></tr></thead>
    <tbody>
      <tr><td>Backend</td><td>TODO</td><td>TODO</td></tr>
      <tr><td>Frontend</td><td>TODO</td><td>TODO</td></tr>
      <tr><td>Infrastructure and setup</td><td>TODO (or: nothing)</td><td>TODO</td></tr>
    </tbody></table></div>
</section>

<section>
  <div class="sec-head"><h2>Questions to answer</h2></div>
  <div class="tbl"><table>
    <thead><tr><th>Question</th><th>Recommended answer</th></tr></thead>
    <tbody><tr><td>TODO</td><td>TODO</td></tr></tbody></table></div>
</section>

<section>
  <div class="sec-head"><h2>Not included</h2></div>
  <div class="prose"><p>TODO: what this plan leaves out on purpose.</p></div>
</section>

<nav class="pager"></nav>
<footer class="foot">A plan, not yet built.</footer>
</main>
</div>
<script src="assets/site.js"></script><script src="assets/shell.js"></script>
</body>
</html>
`);

const data = readSite();
const plans = data.site.categories.find((c) => c.id === 'plans').pages[0];
plans.sub.push({ file, title, summary, status: 'proposed', proposed: date });
writeSite(data);
writeFileSync(indexFile, buildIndex());
console.log(`Created ${file} and listed it under Plans as "proposed". Replace every TODO, then run: node tools/check.mjs`);
