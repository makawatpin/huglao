/* Local preview only. Block external requests and intercept clicks before navigation. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const prices = require("../data/tour-prices.json");
const origin = new URL(process.argv[2]).origin;
assert.equal(new URL(origin).hostname, "127.0.0.1");
const dir = process.argv[3];
const slugs = ["vang-vieng-2-days-1-night", "muang-feuang-2-days-1-night",
  "vientiane-muang-feuang-vang-vieng-3-days", "vang-vieng-3-days-2-nights"];
(async () => {
  const browser = await chromium.launch({channel:"chrome"});
  let clicks=0, cases=0;
  try {
    if(dir) fs.mkdirSync(dir,{recursive:true});
    for(const [i,slug] of slugs.entries()){
      const p=await browser.newPage();
      await p.route("**/*",r=>r.request().url().startsWith(origin+"/") ? r.continue() : r.abort());
      await p.addInitScript(()=>{
        window.events=[];
        window.gtag=(...args)=>window.events.push(args);
        document.addEventListener("click",e=>{if(e.target.closest("a"))e.preventDefault()},true);
      });
      await p.goto(origin+"/tours/"+slug+"/?test=private-marker",{timeout:60000});
      await p.waitForLoadState("networkidle");
      await p.addStyleTag({content:"nextjs-portal{display:none!important}"});
      assert.equal(await p.locator("#stay li").count(),i<2?1:2);
      assert(await p.locator("#booking").innerText().then(t=>t.includes("ยกเลิก")));
      for(const width of [320,360,390,1440]){
        await p.setViewportSize({width,height:844});
        for(let n=2;n<=10;n++){
          await p.selectOption("#party",String(n));
          const url=decodeURIComponent(await p.locator(".tp-line[data-analytics-location=tour_price]").getAttribute("href"));
          assert(url.includes("จำนวนผู้เดินทาง: "+n+" คน"));
          const cards=await p.locator(".tp-rate").allTextContents();
          assert.equal(cards.length,prices[i][n-2].length);
          prices[i][n-2].forEach(({price,vehicle},k)=>{
            assert(cards[k].includes((price*n).toLocaleString("en-US")));
            assert.equal(cards[k].includes("ข้ามด่าน"),vehicle.includes("หนองคาย"));
            cases++;
          });
        }
        await p.selectOption("#party","4");
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        for(const pos of ["tour_hero","tour_price","tour_faq",width===1440?"header_desktop":"bottom_nav","phone"]){
          const a=p.locator(pos==="phone"?'a[href^="tel:"][data-analytics-location=tour_price]':'a[data-analytics-location="'+pos+'"]:not([href^="tel:"])').first();
          const events=await a.evaluate(el=>{window.events=[];el.click();return window.events});
          assert.equal(events.length,1);
          const [,event,params]=events[0];
          assert.equal(event,pos==="phone"?"phone_click":"line_click");
          assert.equal(params.link_location,pos==="phone"?"tour_price":pos);
          assert.equal(params.tour_slug,slug);
          assert.equal(params.page_path,"/tours/"+slug+"/");
          assert(!/private-marker|095|line\.me|เบอร์โทร/.test(JSON.stringify(params)));
          clicks++;
        }
        if(dir&&width===390){
          await p.evaluate(()=>Promise.all([...document.querySelectorAll("main img")].map(img=>{img.loading="eager";return img.decode()})));
          await p.evaluate(()=>document.querySelectorAll("body *").forEach(el=>{if(["fixed","sticky"].includes(getComputedStyle(el).position))el.style.visibility="hidden"}));await p.locator("#stay").screenshot({path:path.join(dir,"stay-"+i+".png")});
          await p.locator("#booking").screenshot({path:path.join(dir,"booking.png")});
          await p.reload();await p.waitForLoadState("networkidle");await p.addStyleTag({content:"nextjs-portal{display:none!important}"});await p.evaluate(()=>Promise.all([...document.querySelectorAll("main img")].map(img=>{img.loading="eager";return img.decode()})));
          await p.screenshot({path:path.join(dir,(i+1)+".png"),fullPage:true});
        }
      }
      console.log(slug);
      await p.close();
    }
    console.log({cases,clicks});
  } finally {await browser.close()}
})();
