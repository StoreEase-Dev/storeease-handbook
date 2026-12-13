// Shared by the handbook tools: read and write the page tree (assets/site.js).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'assets', 'site.js');
const MARK = 'window.HB_SITE = ';

export function readSite() {
  const s = readFileSync(file, 'utf8');
  const at = s.indexOf(MARK);
  return { head: s.slice(0, at), site: JSON.parse(s.slice(at + MARK.length).trim().replace(/;$/, '')) };
}
export function writeSite({ head, site }) {
  writeFileSync(file, `${head}${MARK}${JSON.stringify(site, null, 1)};\n`);
}
export function walk(site) {
  const out = [];
  for (const cat of site.categories) for (const page of cat.pages) {
    out.push({ cat, page, parent: null });
    for (const sub of page.sub ?? []) out.push({ cat, page: sub, parent: page });
  }
  return out;
}
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const today = () => new Date().toLocaleDateString('en-CA');
export const nice = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export function fail(message) { console.error(message); process.exit(1); }
