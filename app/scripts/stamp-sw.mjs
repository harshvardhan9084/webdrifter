// Stamp the service worker's cache version from the built asset hashes.
// Without this, an offline device would keep serving a stale app shell
// (navigation fallback cached under the old, unchanged VERSION) forever.
import { createHash } from 'crypto';
import { readdirSync, readFileSync, writeFileSync } from 'fs';

const names = readdirSync('assets').sort();
const files = names.map((f) => `${f}:${readFileSync('assets/' + f).length}`).join('|');
const v = 'wd-' + createHash('md5').update(files).digest('hex').slice(0, 8);
const sw = readFileSync('sw.js', 'utf8');
if (!/const VERSION = '[^']*'/.test(sw)) {
  console.error('sw.js: VERSION line not found');
  process.exit(1);
}
writeFileSync('sw.js', sw.replace(/const VERSION = '[^']*'/, `const VERSION = '${v}'`));
console.log('SW cache version:', v);
