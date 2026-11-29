const filters = document.querySelector('#filters')
const query = document.querySelector('#query')
const category = document.querySelector('#category')
const theme = document.querySelector('#theme')
const cards = [...document.querySelectorAll('.card')]
const shelves = [...document.querySelectorAll('.shelf')]
const byId = new Map(cards.map(card => [card.dataset.id, card]))
const resultCount = document.querySelector('#results')
const empty = document.querySelector('#empty')
const more = document.querySelector('#more')
const dialog = document.querySelector('#record')
const pageSize = 48
let limit = pageSize
let openedFrom
let activeRecord

function fold(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('en')
}

function urlState(change) {
  const url = new URL(location.href)
  for (const [key, value] of Object.entries(change)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  history.replaceState(null, '', url)
}

function filterCards() {
  const words = fold(query.value).trim().split(/\s+/).filter(Boolean)
  let count = 0
  for (const card of cards) {
    const matches = (!category.value || card.dataset.category === category.value)
      && words.every(word => card.dataset.search.includes(word))
    card.hidden = !matches || ++count > limit
  }
  for (const shelf of shelves) shelf.hidden = !shelf.querySelector('.card:not([hidden])')
  const visible = Math.min(count, limit)
  resultCount.textContent = count > limit
    ? `Showing ${visible} of ${count} drawings`
    : `${count} ${count === 1 ? 'drawing' : 'drawings'}`
  empty.hidden = count !== 0
  more.hidden = count <= limit
  return count
}

function applyFilters() {
  limit = pageSize
  urlState({q: query.value.trim(), cat: category.value})
  filterCards()
}

function restoreFilters() {
  const params = new URLSearchParams(location.search)
  query.value = params.get('q') ?? ''
  category.value = params.get('cat') ?? ''
  filterCards()
}
filters.hidden = false
restoreFilters()
query.addEventListener('input', applyFilters)
category.addEventListener('change', applyFilters)
filters.addEventListener('submit', event => {
  event.preventDefault()
  applyFilters()
})
document.querySelector('#reset').addEventListener('click', () => {
  query.value = ''
  category.value = ''
  applyFilters()
  query.focus()
})
more.addEventListener('click', () => {
  const visible = cards.filter(card => !card.hidden).length
  limit += pageSize
  filterCards()
  cards.filter(card => !card.hidden)[visible]?.querySelector('a').focus()
})

theme.value = document.documentElement.dataset.theme ?? 'system'
theme.hidden = false
theme.addEventListener('change', () => {
  if (theme.value === 'system') delete document.documentElement.dataset.theme
  else document.documentElement.dataset.theme = theme.value
  try { localStorage.setItem('pc-picture-bank-theme', theme.value) } catch {}
})

async function readRecord(id) {
  const response = await fetch(`metadata/json/${id}.json`)
  if (!response.ok) throw new Error('Image metadata could not be loaded')
  return response.json()
}

function field(label, value) {
  const term = document.createElement('dt')
  const definition = document.createElement('dd')
  term.textContent = label
  if (typeof value === 'string') definition.textContent = value
  else definition.append(value)
  document.querySelector('#metadata').append(term, definition)
}

async function openRecord(card) {
  const link = card.querySelector('a')
  openedFrom = link
  activeRecord = card.dataset.id
  const id = activeRecord
  const large = document.querySelector('#large')
  const png = document.querySelector('#png')
  const original = document.querySelector('#original')
  document.querySelector('#record-title').textContent = card.querySelector('.caption').textContent
  document.querySelector('#metadata').replaceChildren()
  const status = document.querySelector('#record-status')
  status.textContent = 'Loading source details…'
  png.href = link.href
  png.download = `${id}.png`
  large.src = link.href
  large.alt = card.querySelector('.caption').textContent
  original.hidden = true
  urlState({image: id})
  if (!dialog.open) dialog.showModal()
  try {
    const record = await readRecord(id)
    if (activeRecord !== id || !dialog.open) return
    if (record.id !== id) throw new Error('Image not found in collection')
    status.textContent = ''
    field('Image ID', id)
    field('Category', record.category)
    field('Original disc', record.disc)
    field('Original path', record.original_path)
    field('Original format', record.original_format)
    field('Source country', record.source_country || 'Unspecified')
    if (record.style_cluster) field('Style cluster', record.style_cluster)
    if (Number.isFinite(record.style_outlier_score)) field('Style outlier score', `${record.style_outlier_score.toFixed(4)} / 1`)
    field('Source kit', record.source_kit)
    field('PNG dimensions', `${record.width} × ${record.height} px`)
    if (record.duplicates.length) {
      const list = document.createElement('ul')
      for (const copy of record.duplicates) {
        const item = document.createElement('li')
        item.textContent = `${copy.disc} · ${copy.path} (${copy.format}) · ${copy.match}`
        list.append(item)
      }
      field('Other disc copies', list)
    }
    if (record.notes) field('Notes', record.notes)
    if (record.original) {
      original.href = record.original
      original.download = record.original.split('/').at(-1)
      original.textContent = `Download original ${record.original_format}`
      original.hidden = false
    }
  } catch {
    if (activeRecord === id && dialog.open) {
      status.textContent = 'Source details could not be loaded. The complete metadata is available as CSV and JSON.'
    }
  }
}

if (typeof dialog.showModal === 'function') {
  document.querySelector('#gallery').addEventListener('click', event => {
    const link = event.target.closest('.card a')
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    openRecord(link.closest('.card'))
  })
  dialog.addEventListener('close', () => {
    activeRecord = undefined
    document.querySelector('#large').removeAttribute('src')
    urlState({image: null})
    if (openedFrom?.offsetParent) openedFrom.focus()
    else query.focus()
  })
  const linked = byId.get(new URLSearchParams(location.search).get('image'))
  if (linked) openRecord(linked)
}
