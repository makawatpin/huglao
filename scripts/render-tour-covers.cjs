/* Typeset the share cards in a browser using the site's own photos, logo and fonts.
   Run from the project root with Playwright and Chrome installed. */
const fs = require("node:fs"), path = require("node:path"), {pathToFileURL} = require("node:url");
const {chromium} = require("playwright");
const url = p => pathToFileURL(path.resolve(p)).href;
const dir = "public/images/tour-covers";
const cards = [
 ["vang-vieng-2-days-1-night","tham-chang-vang-vieng/blue-pool","วังเวียง","ถ้ำจังและบลูลากูน จากเวียงจันทน์",2,50],
 ["vang-vieng-3-days-2-nights","vang-vieng-scenery/rice-fields-limestone-mountains","วังเวียง","พักสองคืน เที่ยววังเวียงเต็มวัน",3,53],
 ["muang-feuang-2-days-1-night","muang-feuang/riverside-terrace","เมืองเฟือง","จากเวียงจันทน์ไปพักริมน้ำลิก",2,63],
 ["vientiane-muang-feuang-vang-vieng-3-days","muang-feuang/limestone-fields","เมืองเฟืองและวังเวียง","ออกจากเวียงจันทน์ พักเมืองละคืน",3,43],
];
(async()=>{
 fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({channel:"chrome"});
 const temp=path.resolve(".tour-cover-"+require("node:crypto").randomUUID()+".html");
 try{
 const page=await browser.newPage({viewport:{width:1200,height:630}});
 for(const [slug,photo,title,caption,days,y] of cards){
 fs.writeFileSync(temp,`<!doctype html><html lang="th"><meta charset="utf-8"><style>
 @font-face{font-family:serifThai;src:url("${url('app/fonts/NotoSerifThai-Variable.woff2')}")}
 @font-face{font-family:sansThai;src:url("${url('app/fonts/NotoSansThai-Variable.woff2')}")}
 *{box-sizing:border-box}body{margin:0;background:#102f26;color:#fff9e9;font:500 29px sansThai}
 main{height:630px;display:grid;grid-template-columns:52% 48%}
 .photo{width:100%;height:630px;object-fit:cover;object-position:50% ${y}%}
 section{padding:57px 48px 54px;display:flex;align-items:flex-start;flex-direction:column}
 .logo{width:248px;height:auto}small{margin-top:auto;color:#efd18a;font-size:29px;display:flex;align-items:center;gap:16px}
 small:before{content:"";width:45px;height:2px;background:#d9b365}
 h1{font:650 ${title.length>12?68:88}px/1.32 serifThai;margin:16px 0 20px}
 p{font-size:31px;color:#f1eee3;margin:0;line-height:1.55}
 </style><main><img class="photo" src="${url('public/images/'+photo+'.webp')}"><section><img class="logo" src="${url('public/assets/huglao-nav-logo.webp')}"><small>${days} วัน ${days-1} คืน</small><h1>${title==='เมืองเฟืองและวังเวียง'?'เมืองเฟือง<br>และวังเวียง':title}</h1><p>${caption}</p></section></main>`);
 await page.goto(url(temp));await page.evaluate(()=>document.fonts.ready);
 if(!await page.evaluate(()=>document.documentElement.scrollHeight===630&&[...document.images].every(i=>i.naturalWidth)))throw Error(slug);
 await page.screenshot({path:dir+'/'+slug+'.jpg',quality:91});
 }
 fs.writeFileSync(temp,'<style>body{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#eee9dc}img{width:100%}</style>'+cards.map(([s])=>'<img src="'+url(dir+'/'+s+'.jpg')+'">').join(''));
 await page.setViewportSize({width:970,height:514});await page.goto(url(temp));
 await page.screenshot({path:path.resolve(process.argv[2]||'cover-review.png'),fullPage:true});
 }finally{fs.rmSync(temp,{force:true});await browser.close()}
})()
