// The icon font in src/index.html holds only the icons listed in icon_names. An icon missing from that list
// shows its name as text instead of the drawing, so this script fails when the app uses one that is not there.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const index = readFileSync('src/index.html', 'utf8');
const listed = index.match(/icon_names=([a-z0-9_,]+)/)?.[1].split(',') ?? [];

const used = new Map(); // icon -> first file that uses it
const add = (icon, file) => used.has(icon) || used.set(icon, file);
const literals = text => [...text.matchAll(/'([a-z0-9_]+)'/g)].map(m => m[1]);

function scan(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      scan(path);
      continue;
    }
    if (!/\.(html|ts)$/.test(entry.name) || entry.name.endsWith('.spec.ts')) continue;
    const text = readFileSync(path, 'utf8');
    // <mat-icon>name</mat-icon>, and the quoted names in <mat-icon>{{ a ? 'x' : 'y' }}</mat-icon>
    for (const [, content] of text.matchAll(/<mat-icon[^>]*>([^<]*)<\/mat-icon>/g)) {
      const names = content.includes('{{')
        ? [...content.matchAll(/[?:]\s*'([a-z0-9_]+)'/g)].map(m => m[1]) // the outcomes, not what is compared
        : [content.trim()];
      names.filter(Boolean).forEach(icon => add(icon, path));
    }
    // Icons kept in code: { icon: 'name' } and const SOME_ICONS = ['a', 'b']
    for (const [, icon] of text.matchAll(/\bicon:\s*'([a-z0-9_]+)'/g)) add(icon, path);
    for (const [, list] of text.matchAll(/[A-Z_]*ICONS\s*=\s*\[([^\]]*)\]/g)) literals(list).forEach(icon => add(icon, path));
  }
}
scan('src/app');

const missing = [...used.keys()].filter(icon => !listed.includes(icon)).sort();
const unused = listed.filter(icon => !used.has(icon));
const sorted = [...listed].sort();
let failed = false;

if (missing.length) {
  failed = true;
  console.error('Icons used but not in icon_names (src/index.html):');
  missing.forEach(icon => console.error(`  ${icon}  (${used.get(icon)})`));
}
if (listed.join() !== sorted.join()) {
  failed = true;
  console.error('icon_names must be in alphabetical order:\n  ' + sorted.join(','));
}
if (unused.length) console.warn('In icon_names but not found in the code (fine if set some other way): ' + unused.join(', '));
if (!failed) console.log(`All ${used.size} icons are in the font.`);
process.exit(failed ? 1 : 0);
