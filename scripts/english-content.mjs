// The original default locale holds Thai copy, including the shared slug.
const DEFAULT_TH = 'en-US'
const DEFAULT_EN = 'en-GB'
const tags = new Map([['paragraph', 'p'], ['heading-2', 'h2'], ['heading-3', 'h3']])
const marks = new Map([['bold', 'strong'], ['italic', 'em'], ['underline', 'u'], ['code', 'code']])
const english = s => typeof s === 'string' && /[a-z]/i.test(s) && !/\p{Script=Thai}/u.test(s) && s.isWellFormed()
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

function inline(nodes, allowLinks = true) {
  if (!Array.isArray(nodes)) return null
  let text = '', html = ''
  for (const node of nodes) {
    if (node?.nodeType === 'text' && typeof node.value === 'string') {
      let value = escape(node.value).replace(/\r?\n/g, '<br>')
      if (!Array.isArray(node.marks ?? [])) return null
      for (const mark of node.marks ?? []) {
        const tag = marks.get(mark?.type)
        if (!tag) return null
        value = '<' + tag + '>' + value + '</' + tag + '>'
      }
      text += node.value
      html += value
    } else if (allowLinks && node?.nodeType === 'hyperlink') {
      const href = node.data?.uri
      const label = inline(node.content, false)
      if (typeof href !== 'string' || !label?.text.trim() ||
          !/^(https?:\/\/|\/(?!\/)|#|mailto:|tel:)/i.test(href) ||
          /[\\\s<>"\u0000-\u001f]/.test(href) || !URL.canParse(href, 'https://www.huglao.com/')) return null
      text += label.text
      html += '<a href="' + escape(href) + '">' + label.html + '</a>'
    } else return null
  }
  return {text: text.trim(), html}
}

// Contentful can paste several paragraphs into a single text node. Split
// before rendering marks, leaving headings and hyperlink labels intact.
function splitParagraph(block) {
  if (block?.nodeType !== 'paragraph' || !Array.isArray(block.content)) return [block]
  const lines = [[]]
  for (const node of block.content) {
    if (node?.nodeType !== 'text' || typeof node.value !== 'string') {
      lines.at(-1).push(node)
      continue
    }
    for (const [i, value] of node.value.split(/\r\n?|\n/).entries()) {
      if (i) lines.push([])
      if (value) lines.at(-1).push({...node, value})
    }
  }
  return lines.map(content => ({nodeType: 'paragraph', content}))
}

// Only accept complete, explicitly translated entries. Unsupported formatting
// keeps the bundled article intact instead of publishing a partial translation.
export function readArticle(fields, thaiLocale = DEFAULT_TH, englishLocale = DEFAULT_EN) {
  const slug = fields?.slug?.[thaiLocale]
  const title = fields?.title?.[englishLocale]
  const intro = fields?.excerpt?.[englishLocale]
  const body = fields?.content?.[englishLocale]
  if (thaiLocale === englishLocale || typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      !english(title) || !english(intro) || body?.nodeType !== 'document' || !Array.isArray(body.content)) return null
  const blocks = [], html = []
  let headings = ''
  for (const block of body.content.flatMap(splitParagraph)) {
    const tag = tags.get(block?.nodeType)
    const line = inline(block?.content)
    if (!tag || !line) return null
    if (!line.text) continue
    if (/\p{Script=Thai}/u.test(line.text)) return null
    const fragment = '<' + tag + '>' + line.html + '</' + tag + '>'
    if (tag !== 'p') {
      headings += fragment
      continue
    }
    // Keep each heading with its paragraph when guide photos are interleaved.
    blocks.push(line.text)
    html.push(headings + fragment)
    headings = ''
  }
  if (headings || !english(blocks.join(' '))) return null
  return {path: '/articles/' + slug + '/', title: title.trim(), intro: intro.trim(), blocks, html}
}

export async function publishedCopy(pages) {
  const space = process.env.CONTENTFUL_SPACE_ID?.trim()
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN?.trim()
  const th = process.env.HUGLAO_THAI_LOCALE?.trim() || DEFAULT_TH
  const en = process.env.HUGLAO_ENGLISH_LOCALE?.trim() || DEFAULT_EN
  const markup = new Map()
  if (!space || !accessToken || th === en || !/^en(-|$)/i.test(en)) return markup
  const {createClient} = await import('contentful')
  const client = createClient({space, accessToken}).withAllLocales
  const entries = new Map()
  let skip = 0
  for (;;) {
    const {items, total} = await client.getEntries({content_type: 'article', limit: 100, skip, include: 0})
    for (const {fields} of items) {
      const entry = readArticle(fields, th, en)
      if (!entry || !Object.hasOwn(pages, entry.path)) continue
      entries.set(entry.path, entries.has(entry.path) ? null : entry)
    }
    skip += items.length
    if (skip >= total || !items.length) break
  }
  for (const [path, entry] of entries) {
    if (!entry) continue
    pages[path] = [entry.title, entry.intro, pages[path][2], ...entry.blocks]
    markup.set(path, entry.html)
  }
  return markup
}
