import { cpSync, mkdirSync, rmSync, lstatSync, readdirSync, existsSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
const publicFiles = ['index.html', 'robots.txt', 'sitemap.xml', 'rage-switching.mp4', 'rave-guide.mp4', 'luck-dps.html', 'diamond', 'guild-board'];
const skip = new Set(['.git', '.gitkeep', '.DS_Store', 'node_modules']);
let count = 0;
function copy(src, dest) {
  const info = lstatSync(src);
  if (info.isSymbolicLink()) throw new Error('Symlinks are not permitted: ' + src);
  if (info.isDirectory()) {
    mkdirSync(dest, { recursive: true });
    for (const name of readdirSync(src)) {
      if (skip.has(name) || name.startsWith('.')) continue;
      copy(join(src, name), join(dest, name));
    }
  } else if (info.isFile()) {
    if (info.size > 25 * 1024 * 1024) throw new Error('Asset exceeds 25 MiB: ' + src);
    cpSync(src, dest);
    count++;
  } else throw new Error('Unsupported file: ' + src);
}
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const name of publicFiles) copy(join(root, name), join(out, name));
for (const name of ['index.html', 'diamond/index.html', 'diamond/academy/index.html', 'guild-board/index.html']) {
  if (!existsSync(join(out, name))) throw new Error('Missing public entry: ' + name);
}
for (const name of ['diamond-dev', 'diamond-dev-guild', 'diamond/combat-lab', 'scripts', '.git', 'wrangler.jsonc']) {
  if (existsSync(join(out, name))) throw new Error('Unexpected deployment path: ' + name);
}
console.log('SLGG public build ready: ' + count + ' files.');
