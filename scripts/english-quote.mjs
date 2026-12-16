// These functions run in the exported page, after every contact link is parsed.
// Only an explicit language switch carries the validated booking choices over.
function connectQuote(id, initialise, data) {
  const box = document.getElementById(id)
  const output = box.querySelector('output')
  const date = box.querySelector('input[type="date"]')
  const language = document.querySelector('a[hreflang="th"]')
  const contacts = [...document.querySelectorAll(
    'a[data-quote-channel], a[href^="https://wa.me/66959832525"], a[href^="https://line.me/R/oaMessage/"]'
  )].map(link => ({
    link,
    line: link.dataset.quoteChannel === 'line' || link.hostname === 'line.me',
    local: box.contains(link),
    label: link.getAttribute('aria-label')
  }))
  const today = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10)
  const tripDate = () => date.value ? 'Travel date: ' + date.value : 'Travel date to confirm'
  if (date.type === 'text') date.placeholder = 'YYYY-MM-DD'

  // A text fallback ignores min. Round-trip the ISO date to reject e.g. 30 February.
  function validDate(value, min) {
    if (!value) return true
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < min) return false
    const stamp = Date.parse(value)
    return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value
  }

  function update({error, summary, message, choices}) {
    date.min = today()
    if (!date.validity.valid || !validDate(date.value, date.min)) {
      error ??= [date, 'Choose today or a later date in Laos, or leave the travel date blank.' +
        (date.type === 'text' ? ' Use YYYY-MM-DD.' : '')]
    }
    for (const field of box.querySelectorAll('[aria-invalid]')) field.removeAttribute('aria-invalid')
    output.textContent = error ? error[1] : summary
    if (error) error[0].setAttribute('aria-invalid', 'true')
    const encoded = error ? '' : encodeURIComponent(message.filter(Boolean).join('\n'))
    for (const {link, line, local, label} of contacts) {
      if (error) {
        if (local) {
          link.hidden = true
          link.removeAttribute('href')
        } else {
          link.href = '#' + error[0].id
          link.setAttribute('aria-label', 'Review your selection before contacting us. ' + error[1])
        }
        continue
      }
      if (local) link.hidden = false
      if (label === null) link.removeAttribute('aria-label')
      else link.setAttribute('aria-label', label)
      link.href = (line ? 'https://line.me/R/oaMessage/%40022ulrkh/?' : 'https://wa.me/66959832525?text=') + encoded
    }
    if (language) language.search = new URLSearchParams(choices).toString()
  }
  const refresh = initialise(box, data, update, tripDate)
  box.addEventListener('input', e => refresh(e.target))
  box.addEventListener('change', e => refresh(e.target))
  window.addEventListener('pageshow', () => refresh())
  // Recheck tabs left open across midnight in Laos before handing off to chat.
  const checkDay = () => { if (date.min !== today()) refresh() }
  window.addEventListener('focus', checkDay)
  document.addEventListener('click', checkDay, true)
  refresh()
}

export function quoteScript(id, setup, data) {
  const safeData = JSON.stringify(data).replaceAll('<', '\\u003c')
  return `<script>document.addEventListener('DOMContentLoaded',()=>{(${connectQuote.toString()})(${JSON.stringify(id)},${setup.toString()},${safeData})},{once:true})</script>`
}
