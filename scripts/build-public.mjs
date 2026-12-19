import { Script } from 'node:vm';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, lstatSync, readdirSync, existsSync, readFileSync } from 'node:fs';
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
// Reject broken JavaScript before replacing the deployment output.
let checked = 0;
function validate(src) {
  const info = lstatSync(src);
  if (info.isSymbolicLink()) throw new Error('Symlinks are not permitted: ' + src);
  if (info.isDirectory()) {
    for (const name of readdirSync(src)) {
      if (!skip.has(name) && !name.startsWith('.')) validate(join(src, name));
    }
    return;
  }
  if (/\.html?$/i.test(src)) {
    const html = readFileSync(src, 'utf8');
    for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
      const attrs = match[1], code = match[2];
      if (/\bsrc\s*=/i.test(attrs) || !code.trim()) continue;
      const type = (attrs.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i) || []).slice(1).find(Boolean) || '';
      const line = html.slice(0, match.index).split('\n').length;
      if (type.toLowerCase() === 'module') {
        const result = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: code, encoding: 'utf8' });
        if (result.status !== 0) throw new Error(src + ':' + line + '\n' + (result.stderr || result.error));
      } else if (!type || /^(?:text|application)\/(?:java|ecma)script$/i.test(type)) {
        new Script(code, { filename: src, lineOffset: line - 1 });
      } else continue;
      checked++;
    }
  } else if (/\.(?:js|mjs|cjs)$/i.test(src)) {
    const result = spawnSync(process.execPath, ['--check', src], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error(src + '\n' + (result.stderr || result.error));
    checked++;
  }
}
for (const name of publicFiles) validate(join(root, name));
for (const name of ['diamond-dev', 'diamond-dev-guild']) {
  if (existsSync(join(root, name))) validate(join(root, name));
}
console.log('SLGG JavaScript syntax checks passed: ' + checked);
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
