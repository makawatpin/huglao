// Static English companion to the Thai Next export. Run on Node 22.18+.
import fs from 'node:fs'
import details from '../data/english-guide-details.json' with {type:'json'}
import {GA_MEASUREMENT_ID} from '../lib/analytics.ts'
import {tourQuote} from './english-tours.mjs'
import {railPlanner} from './english-rail.mjs'
import credits from '../data/english-credits.json' with {type:'json'}
import {publishedCopy} from './english-content.mjs'
import { CURRENT_PRICE_ROWS } from '../data/pricing.ts'
import { groups } from '../data/directory.ts'
import pages from '../data/english.json' with {type:'json'}

const preview=process.argv.includes('--preview')
const published=preview?new Map():await publishedCopy(pages)
if(!preview)console.log(published.size+' English articles loaded from Contentful')
const root=preview?'../english-preview':'out'
const origin='https://www.huglao.com'
const paths=Object.keys(pages)
const cars='/car-with-driver/', tours='/tours/', guides='/articles/', services='/services/', rail='/services/train-ticket/'
const station='/articles/vientiane-railway-station/', planner='/services/private-trip-planning/'
const cardImages=new Map(groups.flatMap(g=>g.items.map(i=>[i[2],i[3]])))
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const image=u=>pages[u][2]||cardImages.get(u)
const imageURL=u=>new URL(image(u),origin).href
const remote=u=>image(u).startsWith('https://images.ctfassets.net/twrwgudtrvvh/')
const link=(u,label,cls='')=>'<a class="'+cls+'" href="/en'+u+'">'+escape(label)+'</a>'
const heroImage='/images/vang-vieng-scenery/river-limestone-mountains.webp'
const labels={trips:'Private tours & guides',cars:'Choose a vehicle',transfers:'Airport, border & station transfers',tickets:'Train & flight tickets',routes:'Between cities',extras:'Before crossing the border'}
const byGroup=id=>groups.find(g=>g.id===id).items.map(i=>i[2]).filter(u=>pages[u])
const children=u=>paths.filter(v=>v.startsWith(u)&&v!==u)
const cards=(title,urls,id='')=>'<section'+(id?' id="'+id+'"':'')+'><h2>'+title+'</h2><div class="grid">'+urls.map(u=>'<a class="card" href="/en'+u+'"><img loading="lazy" alt="" src="'+image(u)+'"><div><h3>'+escape(pages[u][0])+'</h3><p>'+escape(pages[u][1])+'</p></div></a>').join('')+'</div></section>'
const city=['/vang-vieng/','/tours/muang-feuang-2-days-1-night/','/vientiane/','/luang-prabang/']
const routeNames={
 'thanaleng-city':'Thanaleng border → Vientiane centre',
 'wattay-city-hotel':'Wattay Airport → city hotel',
 'khamsavath-city-hotel':'Khamsavath → city hotel',
 'city-laos-china-railway':'Vientiane centre → Vientiane Station',
 'thanaleng-laos-china-railway':'Thanaleng border → Vientiane Station',
 'wattay-laos-china-railway':'Wattay Airport → Vientiane Station',
 'vientiane-nam-pien-yorla-pa':'Vientiane → Nam Pien Yorla Pa',
 'vientiane-nam-ngum-transfer':'Vientiane → Nam Ngum',
 'vientiane-vang-vieng-transfer':'Vientiane → Vang Vieng',
 'vientiane-muang-feuang-transfer':'Vientiane → Muang Feuang',
 'vientiane-city':'Vientiane city',
 'vientiane-lao-art':'Vientiane & Lao Art Museum',
 'vientiane-nam-ngum':'Nam Ngum',
 'vientiane-vang-vieng':'Vang Vieng',
 'vientiane-muang-feuang':'Muang Feuang',
 'nam-ngum-vang-vieng':'Nam Ngum & Vang Vieng',
 'muang-feuang-vang-vieng':'Muang Feuang & Vang Vieng',
 'nam-ngum-muang-feuang-vang-vieng':'Nam Ngum, Muang Feuang & Vang Vieng'
}
function prices(){
 return '<section id="pricing"><h2>Private vehicle rates</h2><p>Thai baht per vehicle, including the driver, fuel, tolls and driver meals and accommodation. Ask for a quote for the reverse direction or extra stops.</p>'+['transfer','charter'].map(c=>'<table><caption>'+(c==='transfer'?'One-way transfers':'Day trips & round trips from Vientiane')+'</caption><thead><tr><th>Route</th><th>Sedan / SUV</th><th>Van</th></tr></thead><tbody>'+CURRENT_PRICE_ROWS.filter(r=>r.category===c).map(r=>{
 const key=r.id.replace(/-\d+d(\d+n)?$/,'')
 if(!routeNames[key])throw Error(r.id)
 const days=r.id.match(/-(\d+)d/)?.[1]
 return '<tr><th scope="row">'+routeNames[key]+(days?' · '+days+(days==='1'?' day':' days'):'')+'</th>'+[r.prices.sedanSuv,r.prices.standardVan].map(v=>'<td>'+v.toLocaleString('en-US')+'</td>').join('')+'</tr>'
 }).join('')+'</tbody></table>').join('')+'</section>'
}
function sections(u){
 if(u==='/image-credits/')return '<section><h2>Image sources</h2><p>Images have been resized or converted to WebP for the website. Original licences apply.</p><div class="grid">'+credits.map(c=>'<div class="card"><img loading="lazy" src="'+c.src+'" alt=""><div>'+escape(c.author)+'<br><a href="'+c.original+'">Original</a> · <a href="'+c.licenseUrl.replace('http:','https:')+'">'+escape(c.license)+'</a></div></div>').join('')+'</div></section>'
 if(u==='/travel-with-us/')return cards('Routes from Vientiane',children('/routes/'))
 if(u.startsWith('/routes/'))return cards('Plan your stops',[cars, u.includes('muang-feuang')?'/articles/muang-feuang-day-or-overnight/':u.includes('nam-ngum')?'/articles/ban-tha-heua-nam-ngum/':u.includes('nam-pien')?'/articles/nam-pien-yorla-pa/':u.includes('vang-vieng')?'/vang-vieng/':'/vientiane/',planner])
 if(u===guides){
   const groups={'Railway & airport guides':[],'Vang Vieng':[],'Vientiane':[],'More trip planning':[]}
   for(const v of children(guides)){
     const key=/rail|airport/.test(v)?'Railway & airport guides':v.includes('vang-vieng')?'Vang Vieng':v.includes('vientiane')?'Vientiane':'More trip planning'
     groups[key].push(v)
   }
   return Object.entries(groups).map(([heading,urls])=>cards(heading,urls)).join('')
 }
 if(u.startsWith('/articles/rail-'))return cards('Plan your train journey',[rail,station,'/articles/rail-luggage/'].filter(v=>v!==u))
 if(u.startsWith(guides)&&u!==station&&/vang-vieng|vientiane/.test(u))return cards('Nearby & onward',u.includes('vang-vieng')?['/vang-vieng/','/vang-vieng/train-station-transfer/','/routes/vientiane-vang-vieng/']:['/vientiane/','/routes/vientiane-city/',cars])
 if(u==='/')return cards('How can we help?',[cars,station,rail,planner])+cards('Where to next?',city)+cards('Plan your arrival',[guides,'/articles/wattay-airport/','/articles/thanaleng-border/'])
 if(u===services)return groups.map(g=>cards(labels[g.id],byGroup(g.id),g.id)+(g.id==='cars'?link(cars+'#pricing','Compare all vehicle rates →','button'):'')).join('')
 if(u===cars)return cards('Choose a vehicle',byGroup('cars'))+prices()
 if([guides,tours,rail].includes(u))return cards(u===guides?'Travel notes':u===rail?'Rail routes':'Suggested itineraries',children(u))
 if(u.startsWith(tours))return cards('Plan your stay',[planner,cars,'/articles/laos-private-trip-budget/'])
 if(u===station||u.startsWith(rail))return cards('Connect your journey',[rail,cars,station,'/vientiane/thanaleng-transfer/'].filter(v=>v!==u).slice(0,3))
 return cards('Explore your options',[cars,tours,services,guides].filter(v=>v!==u).slice(0,3))
}
function alternates(u){
 return [['th',u],['en','/en'+u],['x-default',u]].map(([lang,path])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+path+'">').join('')
}
const css=fs.readFileSync('scripts/english.css','utf8')
function analytics(id){
 if(!['huglao.com','www.huglao.com'].includes(location.hostname))return
 const script=document.createElement('script')
 script.src='https://www.googletagmanager.com/gtag/js?id='+id
 script.async=true
 window.dataLayer=window.dataLayer||[]
 function gtag(){window.dataLayer.push(arguments)}
 window.gtag=gtag
 gtag('js',new Date())
 gtag('config',id,{page_location:location.origin+location.pathname,language:'en'})
 document.head.append(script)
 document.addEventListener('click',event=>{
  const a=event.target.closest('a')
  if(!a)return
  const name=a.hostname==='wa.me'?'whatsapp_click':a.hostname==='line.me'?'line_click':a.protocol==='tel:'?'phone_click':a.classList.contains('lang')?'language_switch':null
  if(name)gtag('event',name,{language:'en',source_section:a.closest('header,footer,section,form,.hero,#tourQuote')?.id||a.parentElement.tagName.toLowerCase()})
 })
}
function article(u,body){
 const guide=details[u]
 if(!body.length)return ''
 const blocks=published.get(u)?.slice()??body.map(p=>'<p>'+p+'</p>')
 if(guide){
   if(!body.includes(escape(guide.copy)))blocks.push('<h2>'+escape(guide.heading)+'</h2><p>'+escape(guide.copy)+'</p>')
   const photos=guide.photos
   const figure=([src,caption])=>{
     if(!src.startsWith('https://images.ctfassets.net/twrwgudtrvvh/')&&!fs.existsSync('public'+src))throw Error(src)
     return '<figure><img loading="lazy" decoding="async" src="'+escape(src)+'" alt="'+escape(caption)+'"><figcaption>'+escape(caption)+'</figcaption></figure>'
   }
   for(let i=0;i<blocks.length;i++){
     const group=photos.slice(Math.round(i*photos.length/blocks.length),Math.round((i+1)*photos.length/blocks.length))
     if(group.length)blocks[i]+='<div class="photos">'+group.map(figure).join('')+'</div>'
   }
 }
 return '<article>'+blocks.join('')+'</article>'
}
function render(u){
 const [title,intro,,...body]=pages[u].map(escape)
 const home=u==='/', url=origin+'/en'+u
 const msg=encodeURIComponent('Hello HUGLAO, I would like a quote.\nPage: '+pages[u][0]+'\nTravel date: \nFrom / to: \nPassengers and bags: \nPreferred vehicle or service: ')
 const wa='https://wa.me/66959832525?text='+msg
 const description=home?'Private transfers, rail tickets and tailor-made tours in Vientiane, Vang Vieng, Muang Feuang and Luang Prabang.':intro
 const nav=link('/','Home')+link(tours,'Tours')+link(services,'Services')+link(cars+'#pricing','Prices')+link(guides,'Guides')
 const meta=JSON.stringify({'@context':'https://schema.org','@type':u.startsWith(guides)&&u!==guides?'Article':'WebPage',name:pages[u][0],headline:pages[u][0],url,inLanguage:'en',image:imageURL(u),publisher:{'@type':'Organization',name:'HUGLAO',url:origin}})
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} | HUGLAO</title><meta name="description" content="${description}"><link rel="canonical" href="${url}">${alternates(u)}
 <meta property="og:image" content="${imageURL(u)}"><meta property="og:title" content="${title} | HUGLAO"><meta property="og:url" content="${url}">
 <script type="application/ld+json">${meta.replaceAll('<','\\u003c')}</script><script>(${analytics.toString()})("${GA_MEASUREMENT_ID}")</script><style>${css}</style></head><body>
 <header><div><a class="brand" href="/en/"><img src="/assets/huglao-header-emblem.webp" alt="">HUGLAO</a><nav>${nav}</nav><a class="lang" href="${u}" hreflang="th" aria-label="ภาษาไทย">TH | EN</a><a class="button desktop" href="${wa}">WhatsApp</a></div></header>
 <main><div class="hero ${home?'home':''}"><img fetchpriority="high" src="${home?heroImage:image(u)}" alt=""><div><small>${home?'VANG VIENG  /  LAOS':'HUGLAO  /  LAOS'}</small><h1>${title}</h1><p>${intro}</p>
 ${home?link(tours,'Explore private tours →','button'):u===cars?link(cars+'#pricing','See prices ↓','button'):''} <a class="button ${home||u===cars?'outline':''}" href="${wa}">Chat on WhatsApp</a></div></div>
 ${article(u,body)}
 ${u.startsWith(rail)?railPlanner(u):""}${u.startsWith(tours)&&u!==tours?tourQuote(u,pages[u][0]):""}${sections(u)}
 <section class="contact"><small>HUGLAO GROUP</small><h2>Plan your journey</h2><p>Share your date, pickup and destination, number of travellers and luggage. We’ll check availability and confirm the price before you book.</p>
 <a class="button" href="${wa}">Ask on WhatsApp</a> <a class="button outline" href="https://line.me/R/oaMessage/%40022ulrkh/?${msg}">Use LINE</a></section>
 </main><footer>${link("/faq/","FAQ")} ${link("/privacy/","Privacy")} ${link("/image-credits/","Photo credits")} ${link('/about/','About us')} ${link('/terms/','Booking terms')} <a href="tel:+66959832525">+66 95 983 2525</a> <a href="mailto:huglaogroup@gmail.com">huglaogroup@gmail.com</a></footer><nav class="mobile">${nav}</nav></body></html>`
}
let sitemap=preview?'':fs.readFileSync('out/sitemap.xml','utf8')
for(const u of paths){
 if(!remote(u)&&!fs.existsSync('public'+image(u)))throw Error('Missing image '+u)
 if(!preview){
 const file='out'+u+'index.html', th=fs.readFileSync(file,'utf8')
 if(!sitemap.includes('<loc>'+origin+u+'</loc>')||th.includes('content="noindex'))throw Error('Check Thai canonical '+u)
 fs.writeFileSync(file,th.replace('</head>',alternates(u)+'</head>'))
 sitemap=sitemap.replace('</urlset>','<url><loc>'+origin+'/en'+u+'</loc></url>\n</urlset>')
 }
 fs.mkdirSync(root+'/en'+u,{recursive:true})
 fs.writeFileSync(root+'/en'+u+'index.html',render(u))
}
if(!preview)fs.writeFileSync('out/sitemap.xml',sitemap)
console.log(paths.length+' English pages')



