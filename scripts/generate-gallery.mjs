import { readdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const pictures = path.join(root, 'pics');
let entries = [];
try { entries = await readdir(pictures, { withFileTypes: true }); }
catch (err) { if (err.code !== 'ENOENT') throw err; }
const files = entries.filter(e => e.isFile() && !e.name.startsWith('.') && /\.(jpe?g|png|webp|avif|gif)$/i.test(e.name)).map(e => e.name).sort();
const photos = files.map(name => ({src: 'pics/' + encodeURIComponent(name), title: 'Photograph from my collection', year: '', category: '', featured: true}));
await writeFile(path.join(root, 'assets/gallery-data.js'), 'window.MBC_PHOTOS = ' + JSON.stringify(photos, null, 2) + ';\n');
const photoPage = path.join(root, 'photography.html');
let html = await readFile(photoPage, 'utf8');
html = html.replace(/<meta content="(?:noindex,follow|index,follow,max-image-preview:large)" name="robots"\/>/, `<meta content="${photos.length ? 'index,follow,max-image-preview:large' : 'noindex,follow'}" name="robots"/>`);
await writeFile(photoPage, html);
const sitemap = path.join(root, 'sitemap.xml');
let xml = await readFile(sitemap, 'utf8');
const item = '  <url><loc>https://mitadrubanerjeechowdhury.com/photography.html</loc></url>\n';
xml = xml.replace(item, '');
if (photos.length) xml = xml.replace('</urlset>', item + '</urlset>');
await writeFile(sitemap, xml);
console.log(`Gallery: ${photos.length} photographs discovered in pics/`);
