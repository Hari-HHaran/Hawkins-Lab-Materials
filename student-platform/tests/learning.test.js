import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { confusionMetrics, predictTree, scoreQuiz, splitCounts } from '../src/utils/learning.js'
import { weeks } from '../src/lessons/weeks.js'
import { slides } from '../src/lessons/week-01-machine-learning/slides.js'

const load = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const model = load('../src/lessons/week-01-machine-learning/model.json')
const fixtures = load('./week-01-parity.json')

test('browser inference matches Python predictions and leaf IDs', () => {
  assert.equal(fixtures.heldOut.length, 144)
  assert.ok(fixtures.thresholds.length > 0)
  for (const item of [...fixtures.heldOut, ...fixtures.thresholds]) {
    const result = predictTree(model, item.features)
    assert.equal(result.prediction, item.prediction)
    assert.equal(result.leaf.id, item.leafId)
  }
})

test('held-out confusion counts and metrics come from browser predictions', () => {
  const matrix = { tn: 0, fp: 0, fn: 0, tp: 0 }
  for (const { features, actual } of fixtures.heldOut) {
    const { prediction } = predictTree(model, features)
    matrix[actual ? (prediction ? 'tp' : 'fn') : (prediction ? 'fp' : 'tn')]++
  }
  assert.deepEqual(matrix, model.confusion)
  const scores = confusionMetrics(matrix)
  assert.equal(scores.accuracy, 100 / 144)
  assert.equal(scores.precision, 56 / 83)
  assert.equal(scores.recall, 56 / 73)
})

test('invalid model inputs, matrix counts and split shares are rejected', () => {
  const valid = fixtures.heldOut[0].features
  for (const patch of [{ interest: undefined }, { ticket_price: '' }, { food: 0.5 }, { friends: Infinity }, { workload: 99 }]) {
    assert.throws(() => predictTree(model, { ...valid, ...patch }), RangeError)
  }
  assert.throws(() => confusionMetrics({ tn: '', fp: 0, fn: 0, tp: 1 }), RangeError)
  assert.throws(() => splitCounts(720, 80, 22), RangeError)
  assert.deepEqual(confusionMetrics({ tn: 0, fp: 0, fn: 0, tp: 0 }), { accuracy: null, precision: null, recall: null })
})

test('split simulator and quiz scoring', () => {
  assert.deepEqual(splitCounts(720, 60, 20), [432, 144, 144])
  assert.deepEqual(splitCounts(7, 60, 20), [4, 1, 2])
  for (const slide of slides.filter(item => item.type === 'quiz')) {
    assert.equal(scoreQuiz(slide.content, {}), 0)
    assert.equal(scoreQuiz(slide.content, slide.content.map(item => item.correct)), slide.content.length)
  }
})

test('slide IDs, content and phase timings are coherent', () => {
  assert.equal(slides.length, 30)
  assert.equal(weeks[0].slideCount, slides.length)
  assert.equal(new Set(slides.map(slide => slide.id)).size, 30)
  assert.ok(slides.every(slide => slide.title && slide.lead && slide.minutes))
  for (const [from, to, minutes] of [[0, 3, 10], [3, 16, 30], [16, 25, 20], [25, 26, 10], [26, 28, 45], [28, 30, 5]]) {
    assert.equal(slides.slice(from, to).reduce((sum, slide) => sum + slide.minutes, 0), minutes)
  }
})
