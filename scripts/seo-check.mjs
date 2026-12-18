// Reads the built HTML in .next/server/app and checks titles, descriptions, H1 counts.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = '.next/server/app';
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) files.push(p);
  }
})(root);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
let problems = 0;
const rows = [];
for (const file of files.sort()) {
  const html = readFileSync(file, 'utf8');
  const route = '/' + file.slice(root.length + 1).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  if (/_not-found|_global-error|^\/(admin|order)\b/.test(route) || route.includes('_')) continue;
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const issues = [];
  if (!title) issues.push('no title');
  else if (title.length > 66) issues.push(`title ${title.length}`);
  if (!desc) issues.push('no description');
  else if (desc.length > 165 || desc.length < 110) issues.push(`desc ${desc.length}`);
  if (h1s !== 1) issues.push(`h1 x${h1s}`);
  if (issues.length) problems += 1;
  rows.push(`${issues.length ? 'FAIL' : 'ok  '} ${route.padEnd(52)} t=${String(title.length).padEnd(3)} d=${String(desc.length).padEnd(3)} h1=${h1s} ${issues.join(', ')}`);
}
console.log(rows.join('\n'));
console.log(`\n${rows.length} pages checked, ${problems} with problems`);
process.exit(problems ? 1 : 0);
