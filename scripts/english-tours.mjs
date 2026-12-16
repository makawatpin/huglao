import prices from '../data/tour-prices.json' with {type:'json'}

// Same order and passenger offset as the Thai tour catalogue.
const slugs=['vang-vieng-2-days-1-night','muang-feuang-2-days-1-night','vientiane-muang-feuang-vang-vieng-3-days','vang-vieng-3-days-2-nights','vientiane-2-days-1-night']
const rides={'SUV ลาว':'SUV · Lao border · no guide','ตู้ ลาว':'Van with guide · Lao border','ตู้ หนองคาย':'Van with guide · Nong Khai'}
export function tourQuote(path,title){
 const rows=prices[slugs.indexOf(path.split('/').at(-2))]
 if(!rows)throw Error('Missing tour prices for '+path)
 const options=rows.map(group=>group.map(item=>{
   if(!rides[item.vehicle]||!Number.isFinite(item.price))throw Error('Check tour price')
   return [rides[item.vehicle],item.price]
 }))
 return `<section><h2>Price for your group</h2>
 <p>Choose a group size and pickup point to see the price per person and group total in Thai baht. For other group sizes, ask for a custom quote.</p>
 <div id="tourQuote" class="quote">
 <label>Travellers<select id="party">${rows.map((_,i)=>'<option>'+(i+2)+'</option>').join('')}</select></label>
 <label>Vehicle and pickup<select id="vehicle"></select></label>
 <output aria-live="polite"></output><div><a class="button">Check on WhatsApp</a> <a class="button">Ask on LINE</a></div></div>
 <p>Confirm hotel and room arrangements before paying. Allow separately for admission, activities, border costs and meals outside the package.</p>
 <script>(${setupTour.toString()})(${JSON.stringify(options)},${JSON.stringify(title).replaceAll('<','\\u003c')})</script></section>`
}
function setupTour(prices,title){
 const box=document.querySelector('#tourQuote')
 const party=box.querySelector('#party'),vehicle=box.querySelector('#vehicle')
 function show(){
   const [ride,p]=prices[party.selectedIndex][vehicle.selectedIndex]
   const cost='THB '+p.toLocaleString('en-US')+' per person · THB '+(Number(party.value)*p).toLocaleString('en-US')+' total'
   box.querySelector('output').textContent=cost
   const msg=encodeURIComponent([title,'Travel date: ',party.value+' travellers',ride,cost,'Please confirm availability and inclusions.'].join('\n'))
   const [wa,line]=box.querySelectorAll('a')
   wa.href='https://wa.me/66959832525?text='+msg
   line.href='https://line.me/R/oaMessage/%40022ulrkh/?'+msg
 }
 function refresh(){
   vehicle.replaceChildren(...prices[party.selectedIndex].map(([ride])=>new Option(ride)))
   show()
 }
 party.addEventListener('change',refresh)
 vehicle.addEventListener('change',show)
 refresh()
}
