import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, rmdirSync, writeFileSync } from 'node:fs';
import { resolve, relative, join, sep } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { layout } from '../src/layout.mjs';
import { site } from '../src/config.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const output = resolve(root, 'dist');
// Published paths are written with forward slashes. Windows gives backslashes, so compare in one form.
const fromRoot = (target) => relative(root, target).split(sep).join('/');
const pageFolder = resolve(root, 'src/pages');

export async function build() {
  // Only clear the explicitly named, generated directory inside this project.
  if (relative(root, output) !== 'dist') throw new Error('Unexpected build output directory');
  const pages = [];
  for (const file of readdirSync(pageFolder).filter((name) => name.endsWith('.mjs')).sort()) {
    const loaded = (await import(pathToFileURL(join(pageFolder, file)))).default;
    pages.push(...(Array.isArray(loaded) ? loaded : [loaded]));
  }
  if (new Set(pages.map((page) => page.file)).size !== pages.length) throw new Error('Duplicate page output');
  // dist/ holds generated files only. Its list from the last build tells us which repository-root
  // copies this script published before, so only those are ever removed from the root.
  const previous = new Set(listFiles(output));
  rmSync(output, { recursive: true, force: true });
  mkdirSync(output, { recursive: true });
  cpSync(resolve(root, 'public'), output, { recursive: true });
  for (const page of pages) {
    let html = layout(page);
    if (page.file === '404.html') html = html.replace('<head>', '<head>\n<base href="/">');
    writeFileSync(join(output, page.file), html);
  }
  // Old root addresses remain useful. Their shared header and footer match every other page.
  const aliases = [
    ['Studio.dc.html', 'studio.html'],
    ['eucalyptus-edge.html', 'megablast-mayhem.html'],
  ];
  for (const [file, target] of aliases) {
    const page = { file, nav: null, title: 'Page Moved', noindex: true, description: 'This page has moved on the PhoenixGold Game Studios website.', render: () => `<section class="container not-found"><p class="eyebrow">A new home</p><h1>THE FESTIVAL<br><span>HAS MOVED.</span></h1><p>Find our latest games and studio information at the updated page.</p><a class="button" href="${target}">Continue to the updated page →</a></section>` };
    const html = layout(page).replace('<head>', `<head>\n<meta http-equiv="refresh" content="0;url=${target}">`).replace(/<link rel="canonical"[^>]+>/, `<link rel="canonical" href="${site.url}/${target}">`);
    writeFileSync(join(output, file), html);
  }
  // Previous sources were publicly served under /pages/. Keep incoming links working.
  mkdirSync(join(output, 'pages'), { recursive: true });
  for (const page of pages.filter((item) => item.file !== '404.html')) {
    const legacy = { ...page, noindex: true, render: () => `<section class="container not-found"><p class="eyebrow">Page moved</p><h1>WELCOME TO<br><span>THE NEW SITE.</span></h1><a class="button" href="${page.file}">Continue →</a></section>` };
    writeFileSync(join(output, 'pages', page.file), layout(legacy).replace('<head>', `<head>\n<base href="../">\n<meta http-equiv="refresh" content="0;url=../${page.file}">`));
  }
  for (const [file, target] of aliases) {
    const source = readFileSync(join(output, file), 'utf8');
    writeFileSync(join(output, 'pages', file), source.replace('<head>', '<head>\n<base href="../">').replace(`content="0;url=${target}"`, `content="0;url=../${target}"`));
  }
  const urls = pages.filter((page) => !page.noindex).map((page) => `${site.url}/${page.file === 'index.html' ? '' : page.file}`);
  writeFileSync(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
  // GitHub Pages can publish main / (root) without running our Node build.
  // Commit this generated copy as well as dist/ so both publishing modes work.
  // Root publication is additive and careful:
  //  - only top-level HTML, sitemap.xml, robots.txt, .nojekyll, assets/ and pages/ are written;
  //  - a root file is replaced only if this script published it last time or it already matches;
  //    any other file in the way stops the build, so hand-made work is never overwritten;
  //  - a root file is deleted only if the last build published it and this build no longer does;
  //  - anything else under assets/ or pages/ (including assets/images/MM_steamCapsules) is left
  //    alone and listed as a warning.
  const current = listFiles(output);
  const produced = new Set(current);
  for (const path of current) {
    const top = path.split('/')[0];
    if (path.includes('/') ? !['assets', 'pages'].includes(top) : !/^(?:[\w.-]+\.html|sitemap\.xml|robots\.txt|\.nojekyll)$/.test(path)) throw new Error(`Unexpected published file: ${path}`);
    const destination = resolve(root, path);
    if (fromRoot(destination) !== path || isPreserved(path)) throw new Error(`Unexpected root publication target: ${path}`);
    if (existsSync(destination) && !previous.has(path) && !readFileSync(destination).equals(readFileSync(join(output, path)))) {
      throw new Error(`${path} exists in the repository root but was not made by this build. Move it into public/ (or src/) and build again. If dist/ was deleted, restore it first with "git checkout -- dist". Nothing was overwritten.`);
    }
  }
  for (const path of previous) {
    if (produced.has(path) || isPreserved(path)) continue;
    const destination = resolve(root, path);
    if (fromRoot(destination) !== path) continue;
    rmSync(destination, { force: true });
    removeEmptyParents(destination);
  }
  for (const path of current) {
    const destination = resolve(root, path);
    mkdirSync(resolve(destination, '..'), { recursive: true });
    cpSync(join(output, path), destination);
  }
  const unknown = ['assets', 'pages'].flatMap((folder) => listFiles(resolve(root, folder), folder)).filter((path) => !produced.has(path));
  if (unknown.length) console.warn(`Left untouched (not made by this build): ${unknown.slice(0, 10).join(', ')}${unknown.length > 10 ? ` and ${unknown.length - 10} more` : ''}`);
  console.log(`Built ${pages.length} pages, ${aliases.length} legacy routes, and shared assets into dist/ and the repository root.`);
  return pages;
}

// Source artwork kept in the repository root is never generated, so a build never writes or removes it.
const preserved = ['assets/images/MM_steamCapsules'];
const isPreserved = (path) => preserved.some((kept) => path === kept || path.startsWith(`${kept}/`));

// Every file under a folder, as forward-slash paths relative to it. Hidden files are included.
function listFiles(folder, prefix = '') {
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { withFileTypes: true }).flatMap((child) => {
    const path = prefix ? `${prefix}/${child.name}` : child.name;
    if (child.isDirectory()) return isPreserved(path) ? [] : listFiles(join(folder, child.name), path);
    return [path];
  });
}

// Removes folders this build emptied, stopping at the repository root or any folder that still has files.
function removeEmptyParents(file) {
  let folder = resolve(file, '..');
  while (folder.startsWith(root) && relative(root, folder) && !relative(root, folder).startsWith('..') && existsSync(folder) && !readdirSync(folder).length) {
    rmdirSync(folder);
    folder = resolve(folder, '..');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await build();
