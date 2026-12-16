import prices from '../data/tour-prices.json' with {type:'json'}
import { quoteScript } from './english-quote.mjs'

// Matches the order in data/tours.ts, components/TourBooking.tsx and tour-prices.json.
const stays = {
  'vang-vieng-2-days-1-night': 'one night in Vang Vieng',
  'muang-feuang-2-days-1-night': 'one night in Muang Feuang',
  'vientiane-muang-feuang-vang-vieng-3-days': 'one night in Muang Feuang and one in Vang Vieng',
  'vang-vieng-3-days-2-nights': 'two nights in Vang Vieng',
  'vientiane-2-days-1-night': 'one night in Vientiane'
}
const rides = {'SUV ลาว':'SUV · Lao border · no guide','ตู้ ลาว':'Van with guide · Lao border','ตู้ หนองคาย':'Van with guide · Nong Khai'}

export function tourQuote(path, title) {
  const slug = path.split('/').at(-2)
  const rows = prices[Object.keys(stays).indexOf(slug)]
  if (!rows) throw Error('Missing tour prices for ' + path)
  const options = rows.map(group => group.map(({vehicle, price}) => {
    if (!Object.hasOwn(rides, vehicle) || !Number.isFinite(price)) throw Error('Check tour price')
    return {code:vehicle, label:rides[vehicle], price}
  }))
  const capital = slug === 'vientiane-2-days-1-night'
  const rooms = capital
    ? 'Odd-sized groups get an extra room. Ask about an extra bed if you prefer.'
    : 'A party of three shares one room with an extra bed and breakfast for three.'
  return `<section id="tour-price"><h2>Price for your group</h2>
  <p>Choose a pickup point and group size to see the total in Thai baht. For groups outside this range or holiday dates, ask for a quote.</p>
  <div id="tourQuote" class="quote">
  <label>Travellers<select id="party">${rows.map((_,i) => '<option>'+(i+2)+'</option>').join('')}<option value="11">11+</option></select></label>
  <label>Vehicle and pickup<select id="vehicle" aria-describedby="tour-total" required></select></label>
  <label>Travel date (optional)<input type="date" id="tour-date" aria-describedby="tour-total"></label>
  <output id="tour-total" aria-live="polite"></output>
  <div><a class="button" data-quote-channel="whatsapp">Check on WhatsApp</a> <a class="button" data-quote-channel="line">Ask on LINE</a></div></div>
  <noscript>Contact us below with your party size and preferred pickup point for a quote.</noscript>
  <div class="tour-inclusions">
  <h3>What your price covers</h3>
  <p>Stay ${stays[slug]} in a hotel rated three stars or above, with breakfast each morning. The package includes a private vehicle, driver, fuel or charging and tolls${capital ? ', plus drinking water' : ''}. A guide joins van trips only. Confirm the guide’s language and whether travel insurance covers everyone in your group before paying.</p>
  <p>Rates are based on two guests per room. ${rooms} Ask about any supplement for single rooms or a different bed setup.</p>
  <h3>What to budget separately</h3>
  <p>Allow for lunch, dinner, ${capital ? 'other ' : ''}drinks, entry tickets, activities, border charges and personal spending. Tips are optional. The Nong Khai option includes pickup on the Thai side.</p>
  <p>Review your hotel, room type, pickup time and total with us before booking. If your quote is over seven days old, please reconfirm the price, vehicle and rooms.</p>
  </div>
  ${quoteScript('tourQuote', setupTour, {options, title})}</section>`
}

function setupTour(box, {options, title}, update, tripDate) {
  const party = box.querySelector('#party')
  const vehicle = box.querySelector('#vehicle')
  const query = new URLSearchParams(location.search)
  const guests = query.get('guests')
  const requested = [...party.options].some(o => o.value === guests)
  if (requested) party.value = guests

  function setVehicles(code) {
    const group = options[party.selectedIndex] || []
    vehicle.disabled = !group.length
    if (!group.length) {
      vehicle.replaceChildren(new Option('Custom group transport', ''))
      return
    }
    const selected = group.find(r => r.code === code)
    const choices = group.map(r => new Option(r.label))
    if (!selected) {
      const prompt = new Option('Choose vehicle and pickup', '')
      prompt.disabled = true
      choices.unshift(prompt)
    }
    vehicle.replaceChildren(...choices)
    vehicle.value = selected?.label || ''
  }

  setVehicles(requested ? query.get('ride') : options[0][0].code)
  let lastSize = party.value
  return function refresh() {
    if (party.value !== lastSize) {
      const previous = options[Number(lastSize)-2]?.find(r => r.label === vehicle.value)
      setVehicles(previous?.code)
      lastSize = party.value
    }
    const choices = {guests:party.value}
    if (party.value === '11') {
      update({choices, summary:'For 11 or more travellers, ask us to tailor the vehicle and price to your group.',
        message:[title,tripDate(),'11+ travellers','Please confirm vehicle options, pickup points and a group quote.']})
      return
    }
    const ride = options[party.selectedIndex].find(r => r.label === vehicle.value)
    if (!ride) {
      update({choices, error:[vehicle, 'Please select a vehicle and pickup point for this group size.']})
      return
    }
    choices.ride = ride.code
    const total = ride.price * Number(party.value)
    const summary = 'THB ' + ride.price.toLocaleString('en-US') + ' per person · THB ' + total.toLocaleString('en-US') + ' total'
    update({
      choices, summary,
      message:[title, tripDate(), party.value + ' travellers', ride.label, summary,
        'Please confirm availability, room arrangements and inclusions.']
    })
  }
}
