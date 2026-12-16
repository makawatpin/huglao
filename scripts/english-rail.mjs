import {fares,times} from '../data/rail.ts'
import {quoteScript} from './english-quote.mjs'

const routes=['Vientiane → Vang Vieng','Vientiane → Luang Prabang','Luang Prabang → Vang Vieng']
const slugs=['vientiane-vang-vieng','vientiane-luang-prabang','vang-vieng-luang-prabang']
export function railPlanner(path){
  const i=Math.max(0,slugs.indexOf(path.split('/').at(-2)))
  // Fare data for the last route runs Luang Prabang → Vang Vieng.
  const initial=i===2 ? 5 : i*2
  const names=routes.flatMap(s=>[s,s.split(' → ').reverse().join(' → ')])
  return `<section id="calculator"><h2>Estimate your train fare</h2>
  <p>One way, including booking fees. These are sample times. We’ll confirm the train, seats and final fare for your date.</p>
  <form id="railQuote" onsubmit="return false">
  <label>Route<select name="journey">${names.map((d,j)=>'<option'+(j===initial?' selected':'')+'>'+d+'</option>').join('')}</select></label>
  <label>Train and local time<select id="rail-train" name="train" required aria-describedby="rail-total"></select></label>
  <label>Class<select id="rail-seat" name="seat" required aria-describedby="rail-total"></select></label>
  <label>Travel date (optional)<input type="date" id="rail-date" aria-describedby="rail-total"></label>
  <label>Total passengers<input id="rail-people" type="number" inputmode="numeric" name="people" min="1" max="999" value="1" aria-describedby="rail-total" required></label>
  <label>Children included in total<input id="rail-kids" type="number" inputmode="numeric" name="kids" min="0" value="0" placeholder="0" aria-describedby="rail-total"></label>
  <label>Station transfer<select name="ride"><option>None</option><option>To departure station</option><option>From arrival station</option><option>Both stations</option></select></label>
  <output id="rail-total" aria-live="polite"></output>
  <p class="quote-status">The estimate uses the adult fare for everyone. We’ll check child fares and seating before booking. Transfers are quoted separately.</p>
  <div><a class="button" data-quote-channel="whatsapp">Check on WhatsApp</a> <a class="button" data-quote-channel="line">Ask on LINE</a></div>
  </form><noscript>Enable JavaScript to estimate a fare or contact us below.</noscript>
  ${quoteScript('railQuote', setupRail, {schedule:times,prices:fares.map(f=>f[1]),initial})}</section>`
}

function setupRail(form, {schedule,prices,initial}, update, tripDate){
  const {journey,train,seat,people,kids,ride}=form.elements
  const classes=['Second class','First class','Business','Second class','First class','Seat','Sleeper']
  const clock=s=>s.slice(0,2)+':'+s.slice(2)
  const transfers=['none','departure','arrival','both']
  const query=new URLSearchParams(location.search)
  const incoming=query.get('rail')
  const restored=/^[0-5]$/.test(incoming)
  journey.selectedIndex=restored?Number(incoming):initial
  if(restored){
    const n=query.get('people'),c=query.get('kids')
    if(/^[1-9]\d{0,2}$/.test(n))people.value=n
    if(/^\d{1,3}$/.test(c)&&Number(c)<=Number(people.value))kids.value=c
    ride.selectedIndex=Math.max(0,transfers.indexOf(query.get('transfer')))
  }

  // A route change can leave no train selected, so there are no classes yet.
  function replace(select, options, previous, prompt){
    const match=options.find(o=>o.value===previous)
    if(!match && (previous!==undefined || !options.length)){
      const empty=new Option(prompt,'')
      empty.disabled=true
      options.unshift(empty)
    }
    select.replaceChildren(...options)
    select.value=(match||options[0]).value
  }
  function loadTrains(previous){
    const j=journey.selectedIndex
    const choices=schedule[j>>1][j%2].split(' ').map(item=>{
      const [id,start,end]=item.split('/')
      return new Option(id+' · '+clock(start)+'–'+clock(end),id)
    })
    replace(train,choices,previous,'Choose a train')
  }
  function loadSeats(previousClass){
    const indices={C:[0,1,2],D:[3,4],V:[5,6]}[train.value[0]]||[]
    const choices=indices.map(k=>new Option(classes[k],String(k)))
    const previous=previousClass===undefined?undefined:choices.find(o=>o.text===previousClass)?.value||''
    replace(seat,choices,previous,'Choose a class')
    seat.disabled=!train.value
  }
  loadTrains(restored && query.has('train') ? query.get('train') : undefined)
  const incomingSeat=query.get('seat')
  loadSeats(restored && /^[0-6]$/.test(incomingSeat)?classes[Number(incomingSeat)]:undefined)
  let lastRoute=journey.selectedIndex,lastTrain=train.value
  let trainChosen=restored && query.has('train'),seatChosen=restored && query.has('seat')
  let preferred=seat.value?classes[Number(seat.value)]:undefined

  return function refresh(changed){
    if(changed===train)trainChosen=true
    if(changed===seat){
      seatChosen=true
      preferred=classes[Number(seat.value)]
    }
    const j=journey.selectedIndex
    if(lastRoute!==j){
      loadTrains(trainChosen?lastTrain:undefined)
      lastRoute=j
    }
    if(lastTrain!==train.value){
      loadSeats(seatChosen?preferred:undefined)
      lastTrain=train.value
    }
    const choices={rail:String(j)}
    if(train.value)choices.train=train.value
    if(seat.value)choices.seat=seat.value
    const count=Number(people.value),children=Number(kids.value||0)
    kids.max=String(count)
    const validPeople=people.validity.valid&&Number.isInteger(count)&&count>0&&count<=999
    const validKids=kids.validity.valid&&Number.isInteger(children)&&children>=0&&children<=count
    if(validPeople)choices.people=String(count)
    if(validPeople&&validKids)choices.kids=String(children)
    choices.transfer=transfers[ride.selectedIndex]
    const error=!train.value?[train,'Choose a train for this direction.']
      :!seat.value?[seat,'Choose a class available on this train.']
      :!validPeople?[people,'Enter a whole number from 1 to 999 for total passengers.']
      :!validKids?[kids,'Children cannot exceed the total. Enter a whole number or leave it blank.']:null
    if(error){update({choices,error});return}

    const back=j%2===1, business=['C95','C96'].includes(train.value)&&seat.value==='2'
    const fare=back||business?0:prices[j>>1][Number(seat.value)]
    const summary=fare
      ? 'Adult fare estimate · THB '+(fare*count).toLocaleString('en-US')+' total ('+count+' × THB '+fare.toLocaleString('en-US')+')'
      : 'Ask us to confirm this fare. '+(back?'We’ll check the price for this direction.':'We’ll check availability for this class.')
    const [from,to]=journey.value.split(' → ')
    const request=['', 'Hotel to '+from+' station',to+' station to hotel','Both stations · hotel to '+from+' station and '+to+' station to hotel'][ride.selectedIndex]
    update({choices,summary,message:[
      'Train enquiry',journey.value,train.selectedOptions[0].text,classes[+seat.value],tripDate(),
      'Passengers: '+count,'Children: '+children,children?'Please check child fares and seating.':'',
      request?'Station transfer (separate quote): '+request:'Station transfer: None',summary
    ]})
  }
}
