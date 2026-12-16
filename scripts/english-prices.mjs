// Shared figures come from the same price records used by the Thai site.
import { CURRENT_PRICE_ROWS, THAI_SIDE_PICKUP_FEES } from '../data/pricing.ts'
import { CITY_PRICES, LOCAL_VAN_TERMS, priceLabel } from '../data/local-prices.ts'

const cities = {'vientiane':'Vientiane', 'vang-vieng':'Vang Vieng', 'luang-prabang':'Luang Prabang'}
const vehicles = { sedanSuv: 'Sedan / SUV', standardVan: 'Van' }
const transfers = {
  'thanaleng-city':'Thanaleng border → Vientiane centre',
  'wattay-city-hotel':'Wattay Airport → Vientiane hotel',
  'khamsavath-city-hotel':'Khamsavath Station → Vientiane hotel',
  'city-laos-china-railway':'Vientiane centre → Vientiane Station',
  'thanaleng-laos-china-railway':'Thanaleng border → Vientiane Station',
  'wattay-laos-china-railway':'Wattay Airport → Vientiane Station',
  'vientiane-nam-pien-yorla-pa':'Vientiane → Nam Pien Yorla Pa',
  'vientiane-nam-ngum-transfer':'Vientiane → Nam Ngum',
  'vientiane-vang-vieng-transfer':'Vientiane → Vang Vieng',
  'vientiane-muang-feuang-transfer':'Vientiane → Muang Feuang'
}
const trips = {
  'vientiane-city':'Vientiane city',
  'vientiane-lao-art':'Vientiane city and Lao Art Museum',
  'vientiane-nam-ngum':'Nam Ngum',
  'vientiane-vang-vieng':'Vang Vieng',
  'vientiane-muang-feuang':'Muang Feuang',
  'nam-ngum-vang-vieng':'Nam Ngum and Vang Vieng',
  'muang-feuang-vang-vieng':'Muang Feuang and Vang Vieng',
  'nam-ngum-muang-feuang-vang-vieng':'Nam Ngum, Muang Feuang and Vang Vieng'
}
const localRoutes = {
  'vv-station': 'Railway station', 'lp-station': 'Railway station', 'lp-airport': 'Airport',
  'vv-half': 'Half day, up to '+LOCAL_VAN_TERMS.halfDayHours+' hours',
  'vv-day': 'Full day, including station transfers during agreed hours',
  'lp-city': 'Full day in the city', 'lp-kuang-si': 'Full day in the city and at Kuang Si Falls'
}
const money = amount => amount.toLocaleString('en-US')
const pickupFee = id => money(THAI_SIDE_PICKUP_FEES.find(f=>f.id===id).price)
const rateLink = (city, label) => `<a href="/en/car-with-driver/#rates-${city}">${label}</a>`
const currentHours = LOCAL_VAN_TERMS.fullDay.replaceAll('.', ':').split(' ')[0].replace('–',' to ')
const hours = `A full day runs from ${currentHours} local time. Overtime costs THB ${money(LOCAL_VAN_TERMS.overtime)} per hour.`
const extras = `For a vehicle pickup in Thailand, add THB ${pickupFee('nong-khai')} at the Nong Khai border or THB ${pickupFee('udon-thani')} in Udon Thani. Confirm the meeting point and total before booking.`
const contactHelp = 'Choose a price to open a WhatsApp enquiry with that route and vehicle. Add your travel details before sending.'
const terms = '<a href="/en/terms/">Booking and payment terms</a>'
const allPrices = '<a href="/en/car-with-driver/#pricing">Compare all vehicle rates</a>'
const jumpToCity = `<div class="rate-links">${Object.entries(cities).map(([key,name])=>rateLink(key,name)).join('')}</div>`

function waLink(route, vehicle, rate, label) {
  const quote = [route, vehicle, 'THB '+rate+' per vehicle'].join(' · ')
  const message = [
    'Hello HUGLAO, please check availability and confirm the total for this ride.',
    quote, 'Travel date and time: ', 'Pickup: ', 'Drop-off: ', 'Passengers: ', 'Bags: '
  ].join('\n')
  return `<a class="rate-quote" href="https://wa.me/66959832525?text=${encodeURIComponent(message)}" aria-label="Ask on WhatsApp about ${quote}">${label}</a>`
}

function rowHTML(row, keys) {
  const oneWay = row.category==='transfer'
  const name = oneWay ? transfers[row.id] : trips[row.id.replace(/-\d+d(\d+n)?$/,'')]
  if (!name) throw Error('Missing English route label for '+row.id)
  const days = row.id.match(/-(\d+)d/)?.[1]
  const duration = days ? days+' '+(days==='1'?'day':'days') : 'One way'
  const itinerary = oneWay ? name : row.routeSlug==='vientiane-city' ? name : 'Vientiane → '+name+' → Vientiane'
  const route = itinerary+' · '+duration
  return `<tr><th scope="row">${name}${days?' <span>'+duration+'</span>':''}</th>${keys.map(k=>{
    const rate = money(row.prices[k])
    return '<td>'+waLink(route,vehicles[k],rate,rate)+'</td>'
  }).join('')}</tr>`
}

function capitalRates(rows, keys=Object.keys(vehicles)) {
  const transfer = rows.some(r=>r.category==='transfer')
  const charter = rows.some(r=>r.category==='charter')
  return `<div class="rate-city" id="rates-vientiane">
    <h3>From Vientiane</h3>
    <p>Rates include the driver, fuel, tolls and the driver’s meals and accommodation. Budget separately for your own accommodation, meals, admission and activities.</p>
    ${transfer && charter ? '<div class="rate-links"><a href="#rates-transfer">One way</a><a href="#rates-charter">Day trips and longer hires</a></div>' : ''}
    ${['transfer','charter'].map(type=>{
      const selected = rows.filter(r=>r.category===type)
      if(!selected.length)return ''
      const oneWay = type==='transfer'
      return `<table id="rates-${type}" class="rate-table ${keys.length===1?'rate-single':''}">
        <caption>${oneWay?'One-way transfers':'Day trips and round trips'}</caption>
        <thead><tr><th scope="col">${oneWay?'Route':'Destination'} · THB</th>${keys.map(k=>'<th scope="col">'+vehicles[k]+'</th>').join('')}</tr></thead>
        <tbody>${selected.map(row=>rowHTML(row,keys)).join('')}</tbody>
      </table>
      <p class="rate-note">${oneWay?'Follow the arrow for the quoted direction. Ask us to check the fare for the reverse journey, extra stops or a different address.':'Start and finish in Vientiane. The amount covers the whole itinerary for the number of days shown. '+hours}</p>`
    }).join('')}
    <details><summary>Pickup in Thailand and deposits</summary><p>${extras} A deposit of 15–25% applies to a confirmed vehicle quote. ${terms}</p></details>
  </div>`
}

function localRates(city, filterId) {
  const rows = CITY_PRICES[city].filter(r=>!filterId||r.id===filterId)
  if (!rows.length) throw Error('Missing local rates for '+city)
  return `<div class="rate-city" id="rates-${city}">
    <h3>${cities[city]} by private van</h3>
    <p>${filterId?'Choose your direction. Each fare covers one trip between the terminal and a hotel in town.':'Choose a one-way transfer to or from your hotel in town, or hire the van for sightseeing.'} Confirm the pickup address and any stops outside the centre.</p>
    <dl class="local-rates">${rows.map(row=>{
      const label = localRoutes[row.id]
      if (!label) throw Error('Missing local route label for '+row.id)
      const rate = priceLabel(row)
      const single = row.category==='transfer'
      const options = single ? [label+' → hotel', 'Hotel → '+label.toLowerCase()] : [label]
      return `<div><dt>${single?label+' transfer · one way':label}</dt><dd>${options.map(direction=>{
        const ride = cities[city]+' · '+direction+(single?' · one way':'')
        const amount = '<strong>THB '+rate+'</strong>'
        return waLink(ride,'Private van',rate,(single?'<span>'+direction+'</span>':'')+amount)
      }).join('')}</dd></div>`
    }).join('')}</dl>
    <p class="rate-note">${filterId?'':hours+' '}The price includes the van, driver, fuel and the driver’s meals. Allow separately for your meals, accommodation, entry tickets and activities.</p>
    ${filterId?'<p>'+rateLink(city,'See day rates in '+cities[city])+'</p>':''}
  </div>`
}

function rateSection(title, content, intro='') {
  return `<section id="pricing" class="en-rates"><h2>${title}</h2>
    ${intro}
    <p class="rate-intro"><strong>Thai baht (THB) per vehicle.</strong> ${contactHelp}</p>
    ${content}
  </section>`
}

export function prices() {
  return rateSection('Private vehicle rates',
    capitalRates(CURRENT_PRICE_ROWS)+localRates('vang-vieng')+localRates('luang-prabang'),
    '<p>Where will your driver pick you up?</p>'+jumpToCity)
}

function note(heading, text, links='', pricing=false) {
  return `<section class="service-facts"${pricing?' id="pricing"':''}><h2>${heading}</h2>${text}${links?'<div class="rate-links">'+links+'</div>':''}</section>`
}

const services = {
  '/vang-vieng/train-station-transfer/':['vang-vieng','vv-station'],
  '/luang-prabang/train-station-transfer/':['luang-prabang','lp-station'],
  '/luang-prabang/airport-transfer/':['luang-prabang','lp-airport']
}
const vanSpace = '<p>A local 13-seat van typically carries 8–10 travellers with bags. Send the size and number of bags so we can check the vehicle for your date.</p>'
const onward = '<a href="/en/luang-prabang/train-station-transfer/">Luang Prabang station transfer</a><a href="/en/luang-prabang/airport-transfer/">Luang Prabang airport transfer</a>'

export function serviceDetails(u) {
  const slug = u.split('/')[1]
  if (services[u]) {
    const [city,id] = services[u]
    const info = city==='vang-vieng'
      ? '<p>Already hiring a van for the full day in Vang Vieng? Station transfers during your agreed service hours are included.</p>'
      : '<p>Going directly between the airport and the railway station? Tell us your flight and train times for a separate quote.</p>'
    return rateSection('One-way van fares',localRates(city,id)+info,vanSpace)
  }
  if (u==='/vang-vieng/' || u==='/luang-prabang/') {
    return rateSection('Local van rates',localRates(slug),vanSpace)
  }
  if (u==='/vientiane/thanaleng-transfer/') {
    const rows = CURRENT_PRICE_ROWS.filter(r=>r.id.startsWith('thanaleng-'))
    return rateSection('From the Lao border',capitalRates(rows),'<p>Meet at the road checkpoint after immigration. The Thanaleng and Khamsavath railway stations are separate pickup points.</p>')
  }
  if (u==='/vientiane/') {
    const rows = CURRENT_PRICE_ROWS.filter(r=>r.routeSlug==='vientiane-city'||r.routeSlug.startsWith('transfer-'))
    return rateSection('City rides and transfers',capitalRates(rows)+allPrices)
  }
  if (u.startsWith('/routes/')) {
    const rows = CURRENT_PRICE_ROWS.filter(r=>r.routeSlug===u.split('/')[2])
    if (!rows.length) throw Error('Missing journey prices for '+u)
    return rateSection('Prices for this route',capitalRates(rows)+allPrices)
  }
  if (u==='/car-with-driver/sedan-suv/') {
    return rateSection('Sedan and SUV rates',capitalRates(CURRENT_PRICE_ROWS,['sedanSuv'])+allPrices,
      '<p>We’ll confirm the model, seating and boot space with the driver before you book. If you need more space, <a href="/en/van-laos/#pricing">compare van prices</a>.</p>')
  }
  if (u==='/van-laos/') {
    return rateSection('Private van rates',capitalRates(CURRENT_PRICE_ROWS,['standardVan'])+localRates('vang-vieng')+localRates('luang-prabang'),
      '<p>Vans have 10–13 seats depending on the model. Folding a rear row for large cases reduces passenger capacity. For a larger group, <a href="/en/car-with-driver/minibus-bus/#pricing">check coach sizes</a>.</p>'+jumpToCity)
  }
  if (u==='/car-with-driver/minibus-bus/') {
    return note('Group transport from THB 5,000 per day',`<p>Choose a 20-seat minibus, a 28-seat VIP coach or a 45-seat coach. The starting rate applies to the fleet as a whole. Your quote depends on the vehicle, route, dates and number of days.</p>
      <p>If 20 travellers each have a large case, ask us to check the luggage compartment before choosing a 20-seat minibus. We can compare a larger coach and confirm the seating layout with our local partner.</p>`,
      ['20-seat minibus','28-seat VIP coach','45-seat coach'].map(v=>'<a href="https://wa.me/66959832525?text='+encodeURIComponent('Hello HUGLAO, please quote a '+v+'.\nDates: \nRoute: \nPassengers and bags: \nPickup and drop-off: ')+'">Ask about a '+v+'</a>').join(''),true)
  }
  if (u==='/travel-with-us/') {
    return note('Continuing to Luang Prabang?', '<p>For a rail journey, choose your departure city first. Allow time to reach the station and arrange a separate pickup for the drive to your hotel.</p>',
      '<a href="/en/services/train-ticket/vientiane-luang-prabang/">From Vientiane by train</a><a href="/en/services/train-ticket/vang-vieng-luang-prabang/">From Vang Vieng by train</a>'+onward)
  }
  if (u==='/services/local-guide/') {
    return note('Guide fees and languages',`<p>The reference fee for one guide is THB 1,500 per day in Vientiane or THB 2,500 per day for trips outside the capital, including the guide’s accommodation.</p>
      <p>For an English-speaking guide or another language, ask us to check availability and confirm the fee for your route. If you have booked a package, check whether it already includes a guide before adding one.</p>`,terms)
  }
  if (u==='/services/laos-domestic-flights/') {
    return note('Check the airport on your ticket',`<p>Look for VTE for Vientiane (Wattay), LPQ for Luang Prabang or PKZ for Pakse. Confirm the travel date, flight number, baggage allowance and check-in deadline with the airline before booking onward transport.</p>
      <p>For a flight followed by a train, send the scheduled arrival and departure times together. Allow time to collect bags and travel between terminals.</p>`,
      '<a href="/en/articles/wattay-airport/">Wattay Airport pickup</a><a href="/en/luang-prabang/airport-transfer/#pricing">Luang Prabang airport fares</a>')+
      note('Airline information','<p>Check the rules for the airline and fare shown on your ticket. Have your booking reference handy.</p>',
        '<a href="https://www.laoairlines.com/flight-schedule/">Lao Airlines schedule</a><a href="https://www.laoairlines.com/baggage-optional-service-charges/">Baggage and fees</a><a href="https://www.laoairlines.com/airport-check-in/">Airport check-in</a><a href="https://www.laoairlines.com/manage-booking/">Manage a Lao Airlines booking</a><a href="https://lxairways.com/eng/">Lanexang Airways</a>')
  }
  if (u==='/articles/pha-that-luang-vientiane/') {
    return note('Visiting the inner courtyard',
      '<p>Tourism Laos lists admission at LAK 30,000 per person and opening hours of 8 am to noon and 1 pm to 4 pm, Tuesday to Sunday. The courtyard closes on Mondays.</p><p>Some visitors have reported a foreign visitor rate of LAK 60,000. Allow for the higher amount and check the notice at the gate, especially during festivals. Information checked on 16 December 2026.</p>',
      '<a href="https://www.tourismlaos.org/central-provinces/vientiane-capital/">Tourism Laos visitor information</a>')
  }
  if (u==='/articles/fairy-valley-vang-vieng/') {
    return note('When to go and what to budget',
      '<p>The garden’s Google Maps listing showed daily hours of 6 am to 6 pm on 15 December 2026. The café and costume rentals may start later.</p><p>Visitor reviews checked on 16 December 2026 reported LAK 80,000 per person. Allow LAK 160,000 for two and check the posted rate, child prices and any drink credit at the entrance.</p>','')
  }
  if (u==='/services/temporary-border-pass/') {
    return note('Before you request a pass',`<p>Our temporary pass service for eligible Thai travellers at Nong Khai starts at THB 100 per person. The separate THB 350 document-handling service is a different option. Ask the team which service applies and confirm the total before paying.</p>
      <p>Tell us every overnight stop and your intended crossing in both directions. If you are travelling on a foreign passport, check entry requirements for your nationality with the authorities.</p>`,
      '<a href="/en/articles/border-pass-vs-passport-laos/">Compare travel documents</a><a href="/en/vientiane/thanaleng-transfer/#pricing">Lao border pickup</a>')
  }
  if (u==='/terms/') {
    return note('Private vehicles and changes',`<p>${hours} ${extras} These vehicle charges apply to the agreed hire. For a tour package, check what your selected pickup already includes.</p>
      <p>We arrange vehicles through local partners. Confirm your pickup, drop-off, vehicle, luggage capacity and agreed stops in writing. We’ll check any changes to the route, timing or number of days and quote extra costs before you agree.</p>
      <h3>Packages and tickets</h3><p>If a tour quote is more than seven days old, check the price, vehicle and hotel availability again before booking. Confirm the hotel, room type, included meals and payment terms. For train and flight bookings, check the ticket’s change and cancellation rules before payment.</p>`,allPrices)
  }
  if (u==='/about/') {
    return note('Company and contact details',`<p><strong>HUGLAO Group</strong><br>Thai company registration number 0305569009806</p>
      <p>Registered office in Thailand<br>25 Non Bai Bua Sam Road, Bua Yai, Bua Yai District, Nakhon Ratchasima 30120</p>
      <p>We work with local transport partners in Laos. Your booking confirmation will specify the meeting point for your trip.</p>`,
      '<a href="tel:+66959832525">+66 95 983 2525</a><a href="mailto:huglaogroup@gmail.com">huglaogroup@gmail.com</a>'+terms)
  }
  return ''
}
