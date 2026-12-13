// Rebuilds the search index. Run after changing the words on any page.
//   node tools/search-index.mjs
import { writeFileSync } from 'node:fs';
import { buildIndex, indexFile } from './search-lib.mjs';

writeFileSync(indexFile, buildIndex());
console.log('Search index rebuilt.');
