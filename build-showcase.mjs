import fs from 'node:fs';
import path from 'node:path';

const root = import.meta.dirname;
const docsDir = path.join(root, 'docs');
const demosDir = path.join(docsDir, 'demos');

const PROJECTS = [
  { folder: 'AUREN', slug: 'auren' },
  { folder: 'CellStudio', slug: 'cell-studio' },
  { folder: 'Coralux', slug: 'coralux' },
  { folder: 'Fastshot', slug: 'fastshot' },
  { folder: 'FIRN', slug: 'firn' },
  { folder: 'HabitFlow', slug: 'habitflow' },
  { folder: 'LibertyWalkF40', slug: 'liberty-walk-f40' },
  { folder: 'LoopDept', slug: 'loop-dept' },
  { folder: 'MareResidences', slug: 'mare-residences' },
  { folder: 'NovaUnderground', slug: 'nova-underground' },
  { folder: 'ORVA', slug: 'orva' },
  { folder: 'printsempire', slug: 'printsempire' },
  { folder: 'SnowBandits', slug: 'snow-bandits' },
  { folder: 'Summit', slug: 'summit' },
  { folder: 'Sunset', slug: 'sunset' },
  { folder: 'Swirl', slug: 'swirl' },
  { folder: 'Thera', slug: 'thera' },
];

function getDistDir(projectDir) {
  const clientDist = path.join(projectDir, 'dist', 'client');
  if (fs.existsSync(path.join(clientDist, 'index.html'))) return clientDist;
  const dist = path.join(projectDir, 'dist');
  if (fs.existsSync(path.join(dist, 'index.html'))) return dist;
  const out = path.join(projectDir, 'out');
  if (fs.existsSync(path.join(out, 'index.html'))) return out;
  throw new Error(`No built dist found in ${projectDir}`);
}

const ROOT_PREFIXES = ['media', 'images', 'fonts', 'assets', 'vendor', 'public', 'art', 'photos', 'img'];

function rewriteRootPaths(content, ext, isInsideAssetsDir) {
  let out = content;
  const prefix = isInsideAssetsDir && ext === '.css' ? '../' : './';
  for (const dir of ROOT_PREFIXES) {
    out = out.replaceAll(`"/${dir}/`, `"${prefix}${dir}/`);
    out = out.replaceAll(`'/${dir}/`, `'${prefix}${dir}/`);
    out = out.replaceAll(`\`/${dir}/`, `\`${prefix}${dir}/`);
    out = out.replaceAll(`url(/${dir}/`, `url(${prefix}${dir}/`);
  }
  for (const file of ['mark.svg', 'favicon.svg']) {
    out = out.replaceAll(`"/${file}"`, `"${prefix}${file}"`);
    out = out.replaceAll(`'/${file}'`, `'${prefix}${file}'`);
    out = out.replaceAll(`\`/${file}\``, `\`${prefix}${file}\``);
  }
  return out;
}

function copyAndRewriteDir(srcDir, destDir, relFromDemoRoot = '') {
  fs.mkdirSync(destDir, { recursive: true });
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, ent.name);
    const destPath = path.join(destDir, ent.name);
    const relPath = relFromDemoRoot ? `${relFromDemoRoot}/${ent.name}` : ent.name;
    if (ent.isDirectory()) {
      copyAndRewriteDir(srcPath, destPath, relPath);
    } else {
      const ext = path.extname(ent.name).toLowerCase();
      if (ext === '.html' || ext === '.js' || ext === '.css') {
        const raw = fs.readFileSync(srcPath, 'utf8');
        const isInsideAssetsDir = relFromDemoRoot.split('/')[0] === 'assets';
        const rewritten = rewriteRootPaths(raw, ext, isInsideAssetsDir);
        fs.writeFileSync(destPath, rewritten, 'utf8');
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

fs.rmSync(docsDir, { recursive: true, force: true });
fs.mkdirSync(demosDir, { recursive: true });

for (const proj of PROJECTS) {
  const srcDist = getDistDir(path.join(root, proj.folder));
  const destDemo = path.join(demosDir, proj.slug);
  copyAndRewriteDir(srcDist, destDemo);
  console.log(`Assembled ${proj.folder} -> docs/demos/${proj.slug}/`);
}

const previewsSrc = path.join(root, 'previews');
if (fs.existsSync(previewsSrc)) {
  copyAndRewriteDir(previewsSrc, path.join(docsDir, 'previews'));
  console.log('Copied previews/ -> docs/previews/');
}

fs.copyFileSync(path.join(root, 'index.html'), path.join(docsDir, 'index.html'));
console.log('Copied Showcase Hub -> docs/index.html');
console.log('Done! docs/ is ready for GitHub Pages.');

