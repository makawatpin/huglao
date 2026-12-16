// Optional published English content. Use explicit locales only, never a Thai fallback.
export function readArticle(fields, thaiLocale, englishLocale) {
  const slug=fields.slug?.[thaiLocale]
  const title=fields.title?.[englishLocale]?.trim()
  const intro=fields.excerpt?.[englishLocale]?.trim()
  const body=fields.content?.[englishLocale]
  if (!slug || !title || !intro || !body) return null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error('Check article slug')
  const blocks=body.content.map(block=>{
    if (!['paragraph','heading-2','heading-3'].includes(block.nodeType) ||
        block.content.some(node=>node.nodeType!=='text'||node.marks?.length))
      throw Error('English text needs editorial review: '+slug)
    return block.content.map(node=>node.value).join('').trim()
  }).filter(Boolean)
  if(!blocks.length)return null
  return {path:'/articles/'+slug+'/',title,intro,blocks}
}
export async function publishedCopy(pages) {
  const {CONTENTFUL_SPACE_ID:space,CONTENTFUL_ACCESS_TOKEN:accessToken,
    HUGLAO_THAI_LOCALE:th,HUGLAO_ENGLISH_LOCALE:en}=process.env
  if (!en) return
  if (!space || !accessToken || !th || th===en || !/^en(-|$)/i.test(en)) throw Error('Check Contentful locale configuration')
  const {createClient}=await import('contentful')
  const client=createClient({space,accessToken}).withAllLocales
  let skip=0
  const seen=new Set()
  for(;;){
    const {items,total}=await client.getEntries({content_type:'article',limit:100,skip,include:0})
    for(const {fields} of items){
      if(!Object.hasOwn(pages,'/articles/'+fields.slug?.[th]+'/')) continue
      const entry=readArticle(fields,th,en)
      if(!entry) continue
      if(seen.has(entry.path)) throw Error('Duplicate translation '+entry.path)
      seen.add(entry.path)
      pages[entry.path]=[entry.title,entry.intro,pages[entry.path][2],...entry.blocks]
    }
    skip+=items.length
    if(skip>=total || !items.length)break
  }
}
