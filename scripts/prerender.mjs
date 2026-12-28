// Writes dist/<path>/index.html for every page, so the text is readable without JavaScript.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pages } from '../node_modules/.prerender/prerender.js';

const template = readFileSync('dist/index.html', 'utf8');
const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function replaceOnce(html, pattern, replacement) {
  if (html.split(pattern).length !== 2) throw new Error(`Expected exactly one ${pattern} in dist/index.html`);
  return html.replace(pattern, () => replacement);
}

for (const { path, title, description, html } of pages) {
  let page = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />`);
  page = replaceOnce(page, /<meta name="description"[^>]*>/, `<meta name="description" content="${escape(description)}" />`);
  page = replaceOnce(page, '<div id="root"></div>', `<div id="root">${html}</div>`);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}/index.html`, page);
}

// Unknown URLs get this with a 404 status; the app then redirects to the nearest known page.
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Prerendered ${pages.length} pages.`);
