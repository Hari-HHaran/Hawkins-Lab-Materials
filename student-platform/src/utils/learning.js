export function splitCounts(total, training, validation) {
  if (!Number.isInteger(total) || total < 0 ||
      ![training, validation].every(value => Number.isFinite(value) && value >= 0) ||
      training + validation > 100) throw new RangeError('Use a valid total and percentages.')
  const train = Math.floor(total * training / 100)
  const validate = Math.floor(total * validation / 100)
  return [train, validate, total - train - validate]
}

export function confusionMetrics({ tn, fp, fn, tp }) {
  if (![tn, fp, fn, tp].every(value => Number.isSafeInteger(value) && value >= 0)) {
    throw new RangeError('Counts must be non-negative whole numbers.')
  }
  const divide = (a, b) => b ? a / b : null
  return {
    accuracy: divide(tp + tn, tp + tn + fp + fn),
    precision: divide(tp, tp + fp),
    recall: divide(tp, tp + fn),
  }
}

export function predictTree(model, features) {
  const values = model.features.map(({ key, min, max, categories }) => {
    const value = features[key]
    if (!Number.isFinite(value) || value < min || value > max || (categories && !Number.isInteger(value))) {
      throw new RangeError('Choose a valid value for ' + key + '.')
    }
    // scikit-learn converts prediction features to float32 before comparisons.
    return Math.fround(value)
  })
  const path = []
  let id = 0
  while (model.nodes[id].left !== -1) {
    const node = model.nodes[id]
    const left = values[node.feature] <= node.threshold
    path.push({ ...node, leftTaken: left, input: values[node.feature], field: model.features[node.feature] })
    id = left ? node.left : node.right
  }
  const leaf = model.nodes[id]
  return { path, leaf, prediction: leaf.yes > leaf.no ? 1 : 0 }
}

export function scoreQuiz(questions, answers) {
  return questions.reduce((score, question, index) => score + Number(question.correct === answers[index]), 0)
}
