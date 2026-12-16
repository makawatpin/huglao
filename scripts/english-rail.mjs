import {fares,times} from '../data/rail.ts'

const routes=['Vientiane → Vang Vieng','Vientiane → Luang Prabang','Luang Prabang → Vang Vieng']
const slugs=['vientiane-vang-vieng','vientiane-luang-prabang','vang-vieng-luang-prabang']
export function railPlanner(path){
 const slug=path.split('/').at(-2)
 const index=Math.max(0,slugs.indexOf(slug))
 return `<section id="calculator"><h2>Estimate your train fare</h2>
 <p>One way, including booking fees. These are reference times and adult fares. Check availability, child fares and the final price with us before booking.</p>
 <form id="railQuote" onsubmit="return false">
 <label>Route<select name="journey">${routes.map((s,i)=>[s,s.split(' → ').reverse().join(' → ')].map((d,b)=>'<option '+(i===index&&b===Number(i===2)?'selected':'')+'>'+d+'</option>').join('')).join('')}</select></label>
 <label>Train and local time<select name="train"></select></label>
 <label>Class<select name="seat"></select></label>
 <label>Passengers<input type="number" name="people" min="1" max="999" value="1" required></label>
 <label>Children in group<input type="number" name="kids" min="0" value="0" required></label>
 <label>Station transfer<select name="ride"><option>None</option><option>To departure station</option><option>From arrival station</option><option>Both stations</option></select></label>
 <output aria-live="polite"></output><div><a class="button">Check on WhatsApp</a> <a class="button">Ask on LINE</a></div>
 </form><noscript>Enable JavaScript to estimate a fare or contact us below.</noscript>
 <script>(${setupRail.toString()})(${JSON.stringify(times)},${JSON.stringify(fares.map(f=>f[1]))})</script></section>`
}
function setupRail(schedule,prices){
 const form=document.querySelector('#railQuote')
 const {journey,train,seat,people,kids,ride}=form.elements
 const out=form.querySelector('output'),buttons=form.querySelectorAll('a')
 const classes=['Second class','First class','Business','Second class','First class','Seat','Sleeper']
 const clock=s=>s.slice(0,2)+':'+s.slice(2)
 function update(changed){
   const i=journey.selectedIndex>>1,back=journey.selectedIndex%2
   if(changed===journey){
     train.replaceChildren(...schedule[i][back].split(' ').map(item=>{
       const [id,start,end]=item.split('/')
       return new Option(id+' · '+clock(start)+'–'+clock(end),id)
     }))
   }
   if(changed===journey||changed===train){
     const indices={C:[0,1,2],D:[3,4],V:[5,6]}[train.value[0]]
     seat.replaceChildren(...indices.map(k=>new Option(classes[k],String(k))))
   }
   kids.max=people.value
   if(!form.checkValidity()){
     out.textContent='Enter 1–999 passengers. Children cannot exceed the group size.'
     buttons.forEach(a=>{a.removeAttribute('href');a.hidden=true})
     return
   }
   const fare=back||(['C95','C96'].includes(train.value)&&seat.value==='2')?0:prices[i][+seat.value]
   out.textContent=fare?'Adult fare estimate · THB '+(fare*Number(people.value)).toLocaleString('en-US'):'Ask us to confirm this fare.'
   const msg=encodeURIComponent(['Train enquiry',journey.value,train.value,classes[+seat.value],'Travel date: ','Passengers: '+people.value,'Children: '+kids.value,'Station transfer: '+ride.value,out.textContent].join('\n'))
   buttons[0].href='https://wa.me/66959832525?text='+msg
   buttons[1].href='https://line.me/R/oaMessage/%40022ulrkh/?'+msg
   buttons.forEach(a=>a.hidden=false)
 }
 form.addEventListener('input',e=>update(e.target))
 update(journey)
}
