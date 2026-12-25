// Runs after `vite build`: writes a finished HTML file for every page, plus sitemap.xml and
// robots.txt, so search engines and link previews get full content without running JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { PATHS, render, renderHead, renderRobots, renderSitemap } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
for (const marker of ['<!--seo-->', '<!--app-->']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`)
}

function write(path, file) {
  const html = template
    .replace('<!--seo-->', () => renderHead(path))
    .replace('<!--app-->', () => render(path))
  const out = join('dist', file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

for (const path of PATHS) write(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
write('/404', '404.html')
writeFileSync('dist/sitemap.xml', renderSitemap())
writeFileSync('dist/robots.txt', renderRobots())
rmSync('dist-ssr', { recursive: true })
console.log(`Pre-rendered ${PATHS.length} pages, 404, sitemap and robots.txt`)
