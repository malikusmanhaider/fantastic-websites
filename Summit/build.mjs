import {readFile, cp, mkdir, rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root = new URL('./', import.meta.url), dist = new URL('dist/', root);
const assets = JSON.parse(await readFile(new URL('assets.json', root), 'utf8'));
for (const a of assets) {
  const b = await readFile(new URL(a.file, root)).catch(() => null);
  if (!b || b.length !== a.bytes || createHash('sha256').update(b).digest('hex') !== a.sha256) throw Error('Run npm run assets; media missing or changed: ' + a.file);
}
await rm(dist, {recursive: true, force: true}); await mkdir(dist, {recursive: true});
await cp(new URL('index.html', root), new URL('index.html', dist));
await cp(new URL('img/', root), new URL('img/', dist), {recursive: true});
console.log('Built Summit in dist');

