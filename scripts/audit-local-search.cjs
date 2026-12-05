const fs=require('node:fs'),{chromium}=require('playwright');
(async()=>{
 const base=new URL(process.argv[2]);if(base.hostname!=='127.0.0.1' && base.origin!=='https://www.huglao.com')throw Error('Unexpected site');
 const read=async path=>{const u=new URL(path,base);if(u.origin!==base.origin)throw Error('Unexpected origin');return fetch(u,{redirect:'manual',signal:AbortSignal.timeout(60000)})};
 const urls=[...((await (await read('/sitemap.xml')).text()).matchAll(/<loc>(.*?)<\/loc>/g))].map(m=>m[1]);
 if(!urls.length)throw Error('Empty sitemap');
 const previous=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4],'utf8')).rows:[];
 const browser=await chromium.launch({channel:'chrome'}),rows=[];
 try{
 const page=await browser.newPage();await page.route('**/*',r=>r.abort());
 for(const url of urls){
 const path=new URL(url).pathname;
 const old=previous.find(row=>row.path===path);
 if(old&&!path.startsWith('/tours/')){rows.push({...old,issues:old.issues.filter(i=>!i.startsWith('duplicate '))});continue}
 const r=await read(path);
 const row=await page.evaluate(({html,url})=>{
 const d=new DOMParser().parseFromString(html,'text/html'),all=q=>Array.from(d.querySelectorAll(q)),attr=(q,k)=>d.querySelector(q)?.getAttribute(k),issues=[];
 const title=d.title,description=attr('meta[name=description]','content');
 if(!title||!description)issues.push('metadata');
 if(attr('link[rel=canonical]','href')!==url)issues.push('canonical');
 if(all('h1').length!==1)issues.push('h1');
 if(/noindex/i.test(attr('meta[name=robots]','content')))issues.push('noindex');
 const types=[];for(const el of all('script[type="application/ld+json"]'))try{const v=JSON.parse(el.textContent);for(const e of v['@graph']??[v])types.push(e['@type'])}catch{issues.push('jsonld')}
 if(all('main img:not([alt])').length)issues.push('missing alt');
 const links=[...new Set(all('a[href]').map(a=>new URL(a.getAttribute('href'),url)).filter(u=>u.origin===new URL(url).origin).map(u=>u.pathname))];
 return {title,description,issues,types,links}
 },{html:await r.text(),url});
 if(r.status!==200)row.issues.push('HTTP '+r.status);
 rows.push({path,...row});console.log(path,row.issues.join(','));
 }
 const targets=[...new Set(rows.flatMap(r=>r.links))].filter(p=>!rows.some(r=>r.path===p)&&!p.includes('.'));
 const extra=[];for(const p of targets){const r=await read(p);extra.push([p,r.status,r.headers.get('location')]);await r.body?.cancel()}
 for(const k of ['title','description'])for(const r of rows)if(rows.some(o=>o!==r&&o[k]===r[k]))r.issues.push('duplicate '+k);
 fs.writeFileSync(process.argv[3],JSON.stringify({rows,extra},null,2));console.log(rows.length,rows.filter(r=>r.issues.length).length,extra.length)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
