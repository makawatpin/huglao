import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import dimensions from '../data/english-photo-sizes.json' with {type: 'json'}
import places from '../data/english-map-links.json' with {type: 'json'}
import sources from '../data/english-article-sources.json' with {type: 'json'}

const project = fileURLToPath(new URL('../', import.meta.url))
const contentful = 'https://images.ctfassets.net/twrwgudtrvvh/'
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const localSets = new Map()
const sizes = {
  hero: '(max-width: 1250px) 92vw, 1150px',
  article: '(max-width: 560px) 92vw, 730px',
  card: '(max-width: 540px) 92vw, (max-width: 820px) 46vw, 360px',
  credit: '(max-width: 540px) 92vw, (max-width: 820px) 46vw, 294px'
}
let exportedThai

// Generate smaller copies into the static export only. Keep the original as
// the fallback. No image conversion is required on a visitor's device.
export async function prepareEnglishMedia(root) {
  exportedThai = path.resolve(root)
  localSets.clear()
  let sharp
  try {
    sharp = (await import('sharp')).default
  } catch {
    console.warn('Local thumbnails unavailable. Using original image files.')
    return
  }
  const folder = path.join(exportedThai, 'images/en-responsive')
  const queue = Object.keys(dimensions).filter(src => src.startsWith('/'))
  async function worker() {
    while (queue.length) {
      const src = queue.shift()
      const file = path.join(project, 'public', src)
      if (!fs.existsSync(file)) continue
      const bytes = fs.statSync(file).size
      if (bytes < 90 * 1024) continue
      const image = sharp(file)
      const {width, height} = await image.metadata()
      dimensions[src] = [width, height]
      const variants = []
      for (const w of [480, 840]) {
        if (width < w * 1.25) continue
        const buffer = await image.clone().resize({width:w, withoutEnlargement:true}).webp({quality:80}).toBuffer()
        if (buffer.length > bytes * .85) continue
        const name = createHash('sha256').update(buffer).digest('hex').slice(0, 20) + '.webp'
        await fs.promises.mkdir(folder, {recursive:true})
        await fs.promises.writeFile(path.join(folder, name), buffer)
        variants.push('/images/en-responsive/' + name + ' ' + w + 'w')
      }
      if (variants.length) localSets.set(src, [...variants, src + ' ' + width + 'w'])
    }
  }
  await Promise.all([worker(), worker()])
}

// src and alt are unescaped. attrs is supplied only by the site templates.
export function imageTag(src, alt = '', attrs = '', kind = 'article') {
  const original = src.split('?')[0]
  const size = dimensions[original]
  let fallback = src
  let candidates = localSets.get(src)
  if (original.startsWith(contentful) && size) {
    const limit = Math.min(size[0], kind === 'hero' ? 1920 : kind === 'article' ? 1460 : 1080)
    const scaled = w => original + '?w=' + w + '&fm=webp&q=80'
    // Set width only. Keep the aspect ratio and let object-fit handle cards.
    fallback = scaled(Math.min(limit, kind === 'hero' ? 1280 : 840))
    const widths = [360, 480, 640, 840, 1080, 1280, 1600].filter(w => w < limit * .92)
    candidates = [...widths, limit].map(w => scaled(w) + ' ' + w + 'w')
  }
  const intrinsic = size ? ' width="' + size[0] + '" height="' + size[1] + '"' : ''
  const responsive = candidates ? ' srcset="' + escape(candidates.join(', ')) + '" sizes="' + (sizes[kind] || sizes.article) + '"' : ''
  return '<img src="' + escape(fallback) + '" alt="' + escape(alt) + '"' + intrinsic + responsive + (attrs ? ' ' + attrs.trim() : '') + '>'
}

export function mapLinks(u) {
  const destinations = places[u]
  if (!destinations) return ''
  const links = destinations.map(([label, url]) => {
    if (!/^https:\/\/(?:www\.google\.com\/maps[/?]|maps\.app\.goo\.gl\/)/.test(url)) throw Error('Unexpected map destination for ' + u)
    return '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + ' <span aria-hidden="true">↗</span></a>'
  })
  return '<section class="map-links"><h2>Google Maps</h2><div>' + links.join(' ') + '</div></section>'
}

// Prefer the freshly exported Thai article. The offline preview uses a
// snapshot of the same public Article JSON-LD, never a guessed build date.
function sourceArticle(u) {
  if (!/^\/articles\/[a-z0-9-]+\/$/.test(u)) return
  const file = exportedThai && path.join(exportedThai, u, 'index.html')
  if (!file || !fs.existsSync(file)) return sources[u]
  const html = fs.readFileSync(file, 'utf8')
  for (const [, json] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(json)
      const article = [data['@graph'] || data].flat().find(item => ['Article', 'BlogPosting'].includes(item?.['@type']))
      if (article) return article
    } catch {
      console.warn('Invalid Thai structured data for ' + u)
    }
  }
}

export function articleMeta(u) {
  const source = sourceArticle(u)
  const meta = {}
  if (!source) return meta
  const author = source.author
  if (author?.name && ['Organization','Person'].includes(author['@type'])) {
    meta.author = {'@type':author['@type'], name:author.name === 'ทีมงาน HUGLAO' ? 'HUGLAO' : author.name}
    if (author.url === 'https://www.huglao.com') meta.author.url = author.url
  }
  for (const field of ['datePublished','dateModified']) {
    const value = source[field]
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}(?:T|$)/.test(value) && Number.isFinite(Date.parse(value))) meta[field] = value
  }
  return meta
}
