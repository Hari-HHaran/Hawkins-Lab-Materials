const element = id => document.getElementById(id)
const origin = 'http://127.0.0.1:5173'
const slides = '/#/lesson/week-01-machine-learning/'
const fields = {
  objective: 'Learning objective',
  script: 'Suggested explanation',
  simple: 'In simple terms',
  example: 'Analogy or example',
  demo: 'Demonstration or activity solution',
  question: 'Ask the class',
  expected: 'Expected response',
  transition: 'Next transition',
}
let projector
let index = 0
let notes

function render() {
  const note = notes[index]
  const next = index + 1 < notes.length
  element('current-slide').src = origin + slides + (index + 1) + '?preview=1'
  element('next-slide').hidden = !next
  element('end').hidden = next
  if (next) element('next-slide').src = origin + slides + (index + 2) + '?preview=1'
  element('jump').value = index
  element('previous').disabled = index === 0
  element('next').disabled = !next
  element('duration').textContent = note.id + ' · ' + note.minutes + ' min'
  element('slide-title').textContent = note.title
  element('notes').replaceChildren(...Object.entries(fields).flatMap(([key, label]) => {
    const term = document.createElement('dt')
    term.textContent = label
    const description = document.createElement('dd')
    description.textContent = note[key]
    return [term, description]
  }))
  if (projector && !projector.closed) projector.location.href = origin + slides + (index + 1)
}

try {
  const response = await fetch('/notes.json')
  if (!response.ok) throw new Error('Start the presenter with the private Week 01 notes in the repository.')
  notes = await response.json()
  for (const [i, note] of notes.entries()) element('jump').add(new Option(note.id + ' · ' + note.title, i))
  element('jump').addEventListener('change', event => { index = Number(event.target.value); render() })
  element('previous').addEventListener('click', () => { index--; render() })
  element('next').addEventListener('click', () => { index++; render() })
  element('project').addEventListener('click', () => {
    projector = window.open(origin + slides + (index + 1), 'hawkins-projector', 'popup')
    if (!projector) element('status').textContent = 'Allow the projector popup for this local page.'
  })
  element('presenter').hidden = false
  render()
} catch (error) {
  element('status').textContent = error.message
}
