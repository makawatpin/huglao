// Run with node --test scripts/check-english-booking.mjs (Node 24).
// Exercise the emitted scripts with local controls. No browser or network required.
import assert from 'node:assert/strict'
import test from 'node:test'
import {runInNewContext} from 'node:vm'
import {railPlanner} from './english-rail.mjs'
import {tourQuote} from './english-tours.mjs'

class Option {
  constructor(text, value = text) { Object.assign(this, {text, value}) }
}

class Control {
  constructor(id, value = '') {
    this.id = id
    this.value = value
    this.validity = {valid:true} // Simulate missing native date validation.
    this.attrs = {}
    this.dataset = {}
  }
  getAttribute(key) { return this.attrs[key] ?? null }
  setAttribute(key, value) { this.attrs[key] = value }
  removeAttribute(key) { delete this.attrs[key]; if (key === 'href') delete this.href }
}

class Select extends Control {
  get value() { return this.options?.[this.selectedIndex]?.value ?? '' }
  set value(v) { this.selectedIndex = this.options?.findIndex(o => o.value === v) ?? -1 }
  get selectedOptions() { return [this.options[this.selectedIndex]].filter(Boolean) }
  replaceChildren(...options) {
    this.options = options
    this.selectedIndex = options.findIndex(o => !o.disabled)
  }
}

function mount(html, search = '') {
  const date = new Control(html.match(/type="date" id="([^"]+)"/)[1])
  const fields = {people:new Control('rail-people','1'), kids:new Control('rail-kids','0')}
  for (const [,attrs,inner] of html.matchAll(/<select([^>]*)>([\s\S]*?)<\/select>/g)) {
    const id = attrs.match(/id="([^"]+)"/)?.[1]
    const name = attrs.match(/name="([^"]+)"/)?.[1] || id
    const options = Array.from(inner.matchAll(/<option([^>]*)>([^<]*)<\/option>/g),
      ([,attr,text]) => new Option(text, attr.match(/value="([^"]*)"/)?.[1]))
    fields[name] = new Select(id)
    fields[name].replaceChildren(...options)
  }
  const local = ['whatsapp','line'].map(quoteChannel => Object.assign(new Control(), {dataset:{quoteChannel}}))
  const external = ['wa.me','line.me'].map(hostname => Object.assign(new Control(), {hostname}))
  const links = [...local, ...external]
  const output = {}, language = {}, handlers = {}
  const addEventListener = (name, fn) => { handlers[name] = fn }
  const box = {
    elements:fields, addEventListener, contains:link => local.includes(link),
    querySelector:selector => selector === 'output' ? output : selector.startsWith('input') ? date : fields[selector.slice(1)],
    querySelectorAll:() => [...Object.values(fields),date].filter(el => el.getAttribute('aria-invalid'))
  }
  const document = {addEventListener, getElementById:() => box, querySelector:() => language, querySelectorAll:() => links}
  // 00:30 in Laos, one calendar day ahead of UTC.
  class Clock extends Date { static now() { return Date.parse('2026-12-15T17:30:00Z') } }
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]
  runInNewContext(script, {document, window:{addEventListener}, location:{search}, URLSearchParams, Option, Date:Clock})
  handlers.DOMContentLoaded()
  handlers.pageshow()

  function change(target, value) {
    target.value = value
    assert.equal(target.value, value)
    handlers.input({target})
    handlers.change({target})
  }
  function blocked(field) {
    assert.equal(field.getAttribute('aria-invalid'), 'true')
    assert.ok(local.every(a => a.hidden && !a.href), 'Stale quote inside form')
    assert.ok(external.every(a => a.href === '#'+field.id), 'Stale quote outside form')
    assert.doesNotMatch(output.textContent, /THB /)
  }
  function active(...parts) {
    for (const [i,link] of links.entries()) {
      assert.ok(!link.hidden && link.href)
      const url = new URL(link.href)
      assert.equal(url.hostname, i%2 ? 'line.me' : 'wa.me')
      const message = decodeURIComponent(url.search.slice(1).replace(/^text=/,''))
      for (const part of parts) assert.ok(message.includes(part), 'Missing '+part)
    }
  }
  return {...fields, date, language, change, blocked, active}
}

const rail = railPlanner('/services/train-ticket/vientiane-vang-vieng/')
const tour = tourQuote('/tours/vang-vieng-2-days-1-night/', 'Sample tour')

test('Reversing a journey with the default class clears the old quote until a new train is chosen', () => {
  const p = mount(rail)
  p.change(p.train, 'C92')
  p.active('Vientiane → Vang Vieng', 'C92', 'THB ')
  p.change(p.journey, 'Vang Vieng → Vientiane')
  p.blocked(p.train)
  assert.ok(p.seat.disabled)
  const params = new URLSearchParams(p.language.search)
  assert.equal(params.get('rail'), '1')
  assert.ok(!params.has('train') && !params.has('seat'))
  p.change(p.train, 'V159')
  p.change(p.seat, '6')
  p.active('Vang Vieng → Vientiane', 'V159', 'Sleeper')
})

test('An unknown train restored without a class requires a new selection', () => {
  const p = mount(rail, '?rail=0&train=UNKNOWN&people=2')
  p.blocked(p.train)
  p.change(p.train, 'C92')
  p.active('C92', 'Passengers: 2')
})

for (const [name,html] of Object.entries({rail,tour})) {
  test(name+' validates dates on the Laos calendar without native constraints', () => {
    const p = mount(html)
    assert.equal(p.date.min, '2026-12-16')
    for (const [date,valid] of [['2026-12-15',false], ['2026-12-16',true], ['2027-02-29',false],
      ['2028-02-29',true], ['2027-13-01',false], ['bad-date',false], ['',true]]) {
      p.change(p.date, date)
      if (valid) p.active(date ? 'Travel date: '+date : 'Travel date to confirm')
      else p.blocked(p.date)
    }
  })
}
