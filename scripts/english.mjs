// Static English companion to the Thai Next export. Run on Node 22.18+.
import fs from 'node:fs'
import details from '../data/english-guide-details.json' with {type:'json'}
import {GA_MEASUREMENT_ID} from '../lib/analytics.ts'
import {tourQuote} from './english-tours.mjs'
import {railPlanner} from './english-rail.mjs'
import credits from '../data/english-credits.json' with {type:'json'}
import {publishedCopy} from './english-content.mjs'
import {prices,serviceDetails} from './english-prices.mjs'
import {imageTag,mapLinks,articleMeta,prepareEnglishMedia} from './english-media.mjs'
import { groups } from '../data/directory.ts'
import pages from '../data/english.json' with {type:'json'}

const preview=process.argv.includes('--preview')
const published=preview?new Map():await publishedCopy(pages)
if(!preview)console.log(published.size+' English articles loaded from Contentful')
const root=preview?'../english-preview':'out'
await prepareEnglishMedia(root)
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
const labels={trips:'Private tours & guides',cars:'Choose a vehicle',transfers:'Airport, border & station transfers',tickets:'Train & flight tickets',routes:'Day trips & intercity travel',extras:'Before crossing the border'}
const byGroup=id=>groups.find(g=>g.id===id).items.map(i=>i[2]).filter(u=>pages[u])
const children=u=>paths.filter(v=>v.startsWith(u)&&v!==u)
const city=['/vang-vieng/','/vientiane/','/luang-prabang/']
const [vv,vt,lp]=city
const airport='/articles/wattay-airport/', kham='/articles/khamsavath-rail-station/'
const border=vt+'thanaleng-transfer/', lpAir=lp+'airport-transfer/'
const vvTrain=vv+'train-station-transfer/', lpTrain=lp+'train-station-transfer/'
const passports='/services/temporary-border-pass/', day='/routes/vientiane-city/'
const road='/travel-with-us/', muang='/articles/muang-feuang-day-or-overnight/'
const routes=children('/routes/'), routeTo=town=>'/routes/vientiane-'+town+'/'
const transferInfo={
 [station]:['Vientiane Station','Train number and arrival time','City hotel or Thanaleng border'],
 [kham]:['Khamsavath Station','Train number and arrival time','City hotel or onward station'],
 [airport]:['Wattay Airport','Flight number and arrival time','Hotel or onward station'],
 [lpAir]:['Luang Prabang Airport','Flight number and arrival time','Hotel'],
 [vvTrain]:['Vang Vieng Station','Train number and arrival time','Hotel'],
 [lpTrain]:['Luang Prabang Station','Train number and arrival time','Hotel'],
 [border]:['Thanaleng border (Lao side)','Arrival time','City hotel or railway station']
}
function enquiry(u){
 const stop=transferInfo[u]
 const fields=stop?['Pickup: '+stop[0],stop[1]+': ', 'Destination ('+stop[2]+'): ', 'Please confirm the meeting point.']
  :routes.includes(u)?['Route: '+pages[u][0], 'Pickup: Vientiane (please confirm location)', 'Stops / drop-off: '+pages[u][0].replace(/^Vientiane to |^A day in | by road$/g,'')]
  :['Page: '+pages[u][0], 'From / to: ', 'Preferred vehicle or service: ']
 return encodeURIComponent(['Hello HUGLAO, I would like a '+(u==='/'?'ride ':'')+'quote.',...fields,'Travel date: ', 'Passengers and bags: '].join('\n'))
}
const chat=u=>'https://wa.me/66959832525?text='+enquiry(u)
const thumbnail=u=>imageTag(image(u),'','loading="lazy" decoding="async"','card')
function card(u,href=u,title=pages[u][0],intro=pages[u][1],extra=''){
 return '<a class="card" href="/en'+href+'">'+thumbnail(u)+'<div><h3>'+escape(title)+'</h3><p>'+escape(intro)+'</p>'+extra+'</div></a>'
}
const grid=(title,items,id='',cls='')=>'<section class="'+cls+'"'+(id?' id="'+id+'"':'')+'><h2>'+title+'</h2><div class="grid">'+items.join('')+'</div></section>'
const cards=(title,urls,id='')=>grid(title,urls.map(v=>card(v)),id)
const jumps=(items,label)=>'<div class="jumps" aria-label="'+label+'" role="group">'+items.map(([id,name])=>'<a href="#'+id+'">'+name+'</a>').join('')+'</div>'
const stops={
 '/articles/luang-prabang-airport/':lpAir,
 '/articles/luang-prabang-railway-station/':lpTrain,
 '/articles/vang-vieng-railway-station/':vvTrain,
 '/articles/thanaleng-border/':border,
 '/articles/border-pass-vs-passport-laos/':passports
}
function guideAction(u){
 if(!u.startsWith(guides)||u===guides)return ''
 const service=stops[u]||(/\/rail-/.test(u)?rail:u.includes('vang-vieng')?routeTo('vang-vieng'):u===muang?routeTo('muang-feuang'):u.includes('nam-ngum')?routeTo('nam-ngum'):u.includes('nam-pien')?routeTo('nam-pien-yorla-pa'):u.includes('vientiane')?day:planner)
 const action=transferInfo[u]?link(cars+'#rates-vientiane','See transfer rates →'):link(service,pages[service][0]+' →')
 return '<aside class="guide-action">'+action+(u===station?link(border,'Onward to Thanaleng'):u===airport?link('/services/laos-domestic-flights/','Flight information'):'')+'</aside>'
}
function transfers(){
 const items=[station,vvTrain,lpTrain,airport,lpAir,border]
 return grid('Station, airport & border pickups',items.map(u=>{
   if(u!==station&&u!==airport)return card(u)
   return '<div class="card">'+thumbnail(u)+'<div><h3>'+transferInfo[u][0]+' pickup</h3><a class="pick" href="'+chat(u)+'">Request a ride →</a>'+link(u,'Meeting point guide')+'</div></div>'
 }),'transfers','compact')
}
function servicesDirectory(){
 const order=[['transfers','Pickups'],['cars','Vehicles'],['routes','Road trips'],['tickets','Tickets'],['trips','Tours & guides'],['extras','Border pass']]
 return jumps(order,'Service categories')+order.map(([id])=>{
   if(id==='transfers')return transfers()
   const items=byGroup(id)
   return grid(labels[id],items.map(v=>card(v)),id,'compact')+(id==='cars'?link(cars+'#pricing','Compare all vehicle rates →','button compare'):'')
 }).join('')
}
function guideList(){
 const topics=[['arrival','Arrival & borders'],['trains','Train travel'],['places','Sights & day trips'],['food','Food & cafés'],['plans','Trip planning']]
 const entries=children(guides).map(u=>{
  const topic= /railway|airport|border|khamsavath/.test(u)?'arrival':/\/rail-/.test(u)?'trains':/budget|or-muang|overnight/.test(u)?'plans':/cafe|mookata|khao-poun|la-foret|padaek|nem-nuong|pho-|ping-en/.test(u)?'food':'places'
  const cities=['vientiane','vang-vieng','luang-prabang','muang-feuang','nam-ngum'].filter(c=>u.includes(c))
  if(/border|wattay|khamsavath|nam-pien/.test(u))cities.push('vientiane')
  return {u,topic,cities}
 })
 return `<div id="topics"></div><div class="filters" id="find" hidden>
 <label>Destination<select id="destination"><option value="">All destinations</option><option value="vientiane">Vientiane</option><option value="vang-vieng">Vang Vieng</option><option value="luang-prabang">Luang Prabang</option><option value="muang-feuang">Muang Feuang</option><option value="nam-ngum">Nam Ngum</option></select></label>
 <label>Search guides<input type="search" id="keyword" placeholder="Place or topic"></label>
 <div><span role="status" id="matches"></span><button type="button" id="clear">Clear filters</button></div></div>`+
 jumps(topics,'Jump to a topic')+topics.map(([id,title])=>grid(title,entries.filter(e=>e.topic===id).map(({u,cities})=>card(u).replace('<a ','<a data-city="'+cities.join(' ')+'" ')),id,'compact topic')+link(guides+'#topics','Back to topics ↑','back')).join('')+'<script>('+filterGuides.toString()+')()</script>'
}
function filterGuides(){
 const el=id=>document.getElementById(id)
 const dest=el('destination'), query=el('keyword')
 const list=[...document.querySelectorAll('[data-city]')]
 function filter(){
  const term=query.value.trim().toLowerCase()
  let total=0
  for(const a of list){
   a.hidden=!(a.dataset.city.includes(dest.value)&&a.textContent.toLowerCase().includes(term))
   if(!a.hidden)total++
  }
  document.querySelectorAll('.topic').forEach(s=>{
    s.hidden=!s.querySelector('[data-city]:not([hidden])')
    document.querySelector('.jumps a[href="#'+s.id+'"]').hidden=s.hidden
    s.nextElementSibling.hidden=s.hidden
  })
  el('matches').textContent=total?total+(total===1?' guide':' guides'):'No matches. Try another search.'
 }
 el('find').hidden=false
 el('clear').onclick=()=>{dest.value=query.value='';filter();dest.focus()}
 dest.onchange=query.oninput=filter
 window.addEventListener('pageshow',filter)
 filter()
}

function related(u){
 const articlePaths=children(guides)
 const set=articlePaths.filter(v=>u.includes('luang-prabang')?v.includes('luang-prabang'):
 /rail-|khamsavath/.test(u)?/rail-|khamsavath/.test(v):
 /border/.test(u)?v.includes('border'):
 u.includes('vang-vieng')?v.includes('vang-vieng'):
 /vientiane|wattay/.test(u)?/vientiane|wattay/.test(v):
 !/vieng|vientiane|luang-prabang|rail|border|wattay/.test(v))
 const next=set[(set.indexOf(u)+1)%set.length]
 const options=stops[u]?[stops[u],u.includes('border')?border:rail]:
  u===station||u===kham||u===airport?[border,rail,vt]:
  u.includes('/rail-')?[rail,station]:
  u.includes('vang-vieng')?[vv,vvTrain]:u.includes('vientiane')?[vt,day]:
  u===muang?[routeTo('muang-feuang'),tours+'muang-feuang-2-days-1-night/']:[road,planner]
 return [...new Set([next,...options,guides])].filter(v=>v&&v!==u).slice(0,3)
}
function sections(u){
 if(u==='/image-credits/')return '<section><h2>Image sources</h2><p>Images have been resized or converted to WebP for the website. Original licences apply.</p><div class="grid">'+credits.map(c=>'<div class="card">'+imageTag(c.src,'','loading="lazy"','credit')+'<div>'+escape(c.author)+'<br><a href="'+c.original+'">Original</a> · <a href="'+c.licenseUrl.replace('http:','https:')+'">'+escape(c.license)+'</a></div></div>').join('')+'</div></section>'
 if(u==='/')return grid('How can we help?',[card(cars),card(station,services+'#transfers','Station transfers','Choose your arrival city and arrange a pickup.'),card(rail),card(planner)])+
  grid('Where to next?',[card(vv),card(muang,muang,'Muang Feuang','Compare a day trip with a riverside stay.'),card(vt),card(lp)])+
  cards('Plan your arrival',[guides,airport,'/articles/thanaleng-border/'])
 if(u===guides)return guideList()
 if(u.startsWith(guides))return cards('Continue planning',related(u))
 if(u===services)return servicesDirectory()
 if(u===cars)return cards('Choose a vehicle',byGroup('cars'))+prices()
 if(u===road)return cards('Between cities & day trips',routes.filter(v=>v!==day))+cards('Around Vientiane',[day,vt])+cards('On to Luang Prabang',[rail+'vientiane-luang-prabang/',lp,lpTrain])
 if(routes.includes(u))return cards('Plan your stops',[cars, u.includes('muang-feuang')?muang:u.includes('nam-ngum')?'/articles/ban-tha-heua-nam-ngum/':u.includes('nam-pien')?'/articles/nam-pien-yorla-pa/':u.includes('vang-vieng')?vv:vt,road])+cards('Other routes from Vientiane',[1,2].map(n=>routes[(routes.indexOf(u)+n)%routes.length]))
 if(u===tours)return grid('Compare private tours',children(tours).map(v=>card(v,v,pages[v][0],pages[v][1],'<div class="trip-facts"><strong>'+(v.includes('3-days')?'3 days · 2 nights':'2 days · 1 night')+'</strong><br>Lao border or Nong Khai<br>Price per person by group size and vehicle<br><b>Check your group price →</b></div>')))
 if(u.startsWith(tours))return cards('Plan your stay',[planner,cars,'/articles/laos-private-trip-budget/'])+cards('Compare other tours',children(tours).filter(v=>v!==u))
 if(u===rail)return cards('Rail routes',children(rail))+cards('Before you travel',children('/articles/rail-'))
 if(u.startsWith(rail))return cards('Connect your journey',[u.includes('vientiane')?station:vvTrain,u.includes('luang-prabang')?lpTrain:vvTrain,rail])
 const more={
  [lp]:[lpAir,lpTrain,rail+'vientiane-luang-prabang/'],
  [vv]:[vvTrain,routeTo('vang-vieng'),rail+'vang-vieng-luang-prabang/'],
  [vt]:[station,airport,border,day],
  [border]:['/articles/thanaleng-border/',station,passports],
  [lpTrain]:['/articles/luang-prabang-railway-station/',lp,rail],
  [lpAir]:['/articles/luang-prabang-airport/',lp,'/services/laos-domestic-flights/'],
  [vvTrain]:['/articles/vang-vieng-railway-station/',vv,rail+'vientiane-vang-vieng/'],
  [passports]:['/articles/border-pass-vs-passport-laos/',border,'/articles/thanaleng-border/'],
  [planner]:[tours,'/services/local-guide/','/articles/laos-private-trip-budget/'],
  ['/services/laos-domestic-flights/']:[airport,lpAir,rail],
  ['/services/local-guide/']:[day,planner,tours]
 }
 if(byGroup('cars').includes(u))return cards('Compare vehicles',[cars,...byGroup('cars').filter(v=>v!==u)])
 return cards('Explore your options',more[u]||[cars,tours,services])
}
function navigation(u,hasRate){
 const cityRate= u.includes('luang-prabang')?lp:u.includes('vang-vieng')?vv:/vientiane|wattay|khamsavath|thanaleng/.test(u)?vt:''
 const rates=hasRate?u+'#pricing':cars+(cityRate?'#rates-'+cityRate.split('/')[1]:'#pricing')
 const active=u==='/'?'/':u.startsWith(tours)?tours:u.startsWith(guides)?guides:u.startsWith(cars)||u==='/van-laos/'?rates:services
 return [['/','Home'],[tours,'Tours'],[services,'Services'],[rates,'Car rates'],[guides,'Guides']].map(([path,label])=>
  '<a href="/en'+path+'"'+(path===active?' aria-current="'+(path===u?'page':'location')+'"':'')+'>'+label+'</a>').join('')
}
function alternates(u){
 return [['th',u],['en','/en'+u],['x-default',u]].map(([lang,path])=>'<link rel="alternate" hreflang="'+lang+'" href="'+origin+path+'">').join('')
}
const css=['english','english-prices'].map(name=>fs.readFileSync('scripts/'+name+'.css','utf8')).join('\n')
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
     return '<figure>'+imageTag(src,caption,'loading="lazy" decoding="async"','article')+'<figcaption>'+escape(caption)+'</figcaption></figure>'
   }
   for(let i=0;i<blocks.length;i++){
     const group=photos.slice(Math.round(i*photos.length/blocks.length),Math.round((i+1)*photos.length/blocks.length))
     if(group.length)blocks[i]+='<div class="photos">'+group.map(figure).join('')+'</div>'
   }
 }
 return '<article>'+guideAction(u)+blocks.join('')+'</article>'
}
function render(u){
 const [title,intro,,...body]=pages[u].map(escape)
 const home=u==='/', url=origin+'/en'+u
 const msg=enquiry(u), wa=chat(u)
 const extra=serviceDetails(u)
 const hasRate=u===cars||extra.includes('id="pricing"')
 const guide=u.startsWith(guides)&&u!==guides
 const calculator=u.startsWith(rail)?['calculator','Estimate train fare']:u.startsWith(tours)&&u!==tours?['tour-price','Calculate tour price']:null
 const action=home?link(tours,'Explore private tours →','button outline'):calculator?link(u+'#'+calculator[0],calculator[1]+' ↓','button outline'):hasRate?link(u+'#pricing','See rates ↓','button outline'):''
 const description=home?'Private transfers, rail tickets and tailor-made tours in Vientiane, Vang Vieng, Muang Feuang and Luang Prabang.':intro
 const nav=navigation(u,hasRate)
 const meta=JSON.stringify({'@context':'https://schema.org','@type':u.startsWith(guides)&&u!==guides?'Article':'WebPage',name:pages[u][0],headline:pages[u][0],url,inLanguage:'en',image:imageURL(u),...articleMeta(u),publisher:{'@type':'Organization',name:'HUGLAO',url:origin}})
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title} | HUGLAO</title><meta name="description" content="${description}"><link rel="canonical" href="${url}">${alternates(u)}
 <meta property="og:image" content="${imageURL(u)}"><meta property="og:title" content="${title} | HUGLAO"><meta property="og:url" content="${url}">
 <meta property="og:site_name" content="HUGLAO"><meta property="og:type" content="${guide?'article':'website'}"><meta property="og:description" content="${description}"><meta property="og:image:alt" content="${title} · HUGLAO">
 <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title} | HUGLAO"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${imageURL(u)}"><meta name="twitter:image:alt" content="${title} · HUGLAO">
 <script type="application/ld+json">${meta.replaceAll('<','\\u003c')}</script><script>(${analytics.toString()})("${GA_MEASUREMENT_ID}")</script><style>${css}</style></head><body>
 <header><div><a class="brand" href="/en/"><img src="/assets/huglao-header-emblem.webp" width="240" height="192" alt="">HUGLAO</a><nav>${nav}</nav><a class="lang" href="${u}" hreflang="th" aria-label="ภาษาไทย">TH | EN</a><a class="button quick" href="${wa}">WhatsApp</a></div></header>
 <main><div class="hero ${home?'home':''}">${imageTag(home?heroImage:image(u),'','fetchpriority="high"','hero')}<div><small>${home?'VANG VIENG  /  LAOS':'HUGLAO  /  LAOS'}</small><h1>${title}</h1><p>${intro}</p>
 <a class="button" href="${wa}">${home?'Get a ride quote':transferInfo[u]?'Request a pickup':'Chat on WhatsApp'}</a> ${action}</div></div>
 ${article(u,body)}${extra}${mapLinks(u)}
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



