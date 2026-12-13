import { readFileSync } from 'node:fs'
import { predictTree } from '../../student-platform/src/utils/learning.js'

const model = JSON.parse(readFileSync(new URL('../../student-platform/src/lessons/week-01-machine-learning/model.json', import.meta.url)))
const policies = [
  { term: 'seating', id: 'sample-1', text: 'Hold a small contingency of seats for unexpected arrivals.' },
  { term: 'food', id: 'sample-2', text: 'Ask the fictional catering lead for the cut-off date and minimum order.' },
]

try {
  const source = process.argv[2] ?? new URL('./example-input.json', import.meta.url)
  const input = JSON.parse(readFileSync(source, 'utf8'))
  if (typeof input?.caseId !== 'string' || !input.caseId.trim() || typeof input.question !== 'string' ||
      !input.features || typeof input.features !== 'object') {
    throw new TypeError('Provide a fictional caseId, question and pre-event features.')
  }
  const outcome = predictTree(model, input.features)
  const match = policies.find(item => input.question.toLowerCase().includes(item.term))
  const result = {
    caseId: input.caseId,
    prediction: {
      source: 'trained decision tree on synthetic data',
      label: outcome.prediction ? 'attend' : 'miss',
      leaf: outcome.leaf.id,
      trainingVotes: { attend: outcome.leaf.yes, miss: outcome.leaf.no },
    },
    information: match
      ? { source: 'illustrative keyword lookup', id: match.id, text: match.text }
      : { source: 'illustrative keyword lookup', text: 'No sample guidance found. Ask the organiser.' },
    review: 'Discuss the evidence with the organiser before acting.',
  }
  console.log(JSON.stringify(result, null, 2))
} catch (error) {
  console.log(JSON.stringify({ review: 'Required', error: error.message }))
  process.exitCode = 1
}
