import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const file = path => new URL(path, dist)
const assets = (await readdir(file('assets/'))).map(name => './assets/' + name)
const media = (await readdir(file('media/'))).map(name => './media/' + name)
const precache = ['./index.html', './icon-192.png', './icon-512.png', './mark.svg', './manifest.webmanifest', ...assets, ...media]
const hash = createHash('sha256')
let index = await readFile(file('index.html'), 'utf8')
if (process.env.SITE_URL) {
  const url = new URL(process.env.SITE_URL)
  if (url.protocol !== 'https:' || !url.href.endsWith('/')) throw new Error('SITE_URL must be an absolute HTTPS URL ending in /')
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const canonical = escape(url.href)
  index = index.replace('./media/cover.webp', escape(new URL('media/cover.webp', url).href))
    .replace('</head>', '<link rel="canonical" href="' + canonical + '">\n<meta property="og:url" content="' + canonical + '">\n</head>')
  await writeFile(file('robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + url.href + 'sitemap.xml\n')
  await writeFile(file('sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + canonical + '</loc></url></urlset>\n')
}
await writeFile(file('index.html'), index)
await writeFile(file('404.html'), index)
await writeFile(file('.nojekyll'), '')
for (const path of precache) hash.update(await readFile(file(path)))
const template = await readFile(new URL('./sw-template.js', import.meta.url), 'utf8')
const version = hash.update(template).digest('hex').slice(0, 16)
await writeFile(file('sw.js'), template.replace('BUILD_VERSION', version).replace('PRECACHE_ENTRIES', JSON.stringify(precache)))
