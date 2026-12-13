<script setup>
import { computed, reactive, ref } from 'vue'
import model from '../../lessons/week-01-machine-learning/model.json'
import AttendanceTree from './AttendanceTree.vue'
import { confusionMetrics, splitCounts } from '../../utils/learning.js'

defineProps({ kind: { type: String, required: true } })

const train = ref(60)
const validation = ref(20)
const total = Object.values(model.counts).reduce((sum, count) => sum + count, 0)
const splits = computed(() => splitCounts(total, train.value, validation.value))
const updateTrain = value => {
  train.value = value
  validation.value = Math.min(validation.value, 90 - value)
}
const splitLabels = ['Train', 'Validation', 'Test']

const matrix = reactive({ ...model.confusion })
const editedMatrix = computed(() => Object.keys(matrix).some(key => matrix[key] !== model.confusion[key]))
const validMatrix = computed(() => Object.values(matrix).every(value => Number.isSafeInteger(value) && value >= 0 && value <= 9999))
const metrics = computed(() => validMatrix.value ? confusionMetrics(matrix) : null)
const percent = value => value == null ? 'Undefined' : (value * 100).toFixed(1) + '%'

const rowIndex = ref(0)
const rows = reactive(model.sampleRows.map(values => [...values]))
const row = computed(() => rows[rowIndex.value])
const visibleFeatures = [0, 1, 6, 7]
const labelIndex = model.features.length
const attended = computed(() => rows.filter(values => values.at(-1) === 1).length)

const task = ref('classification')
const duration = ref(45)
const depthIndex = ref(0)
const showSelection = ref(false)
const depth = computed(() => model.depthScores[depthIndex.value])
</script>

<template>
  <AttendanceTree v-if="kind === 'tree'" :model="model" />

  <section v-else-if="kind === 'dataset'" class="experiment" aria-label="Editable dataset">
    <p class="eyebrow">EDITABLE SAMPLE / 8 SYNTHETIC RECORDS</p>
    <div class="experiment-grid">
      <div>
        <label class="control-label">Record
          <select v-model.number="rowIndex"><option v-for="(_, i) in rows" :key="i" :value="i">Record {{ i + 1 }}</option></select>
        </label>
        <div class="controls-grid dataset-controls">
          <label v-for="i in visibleFeatures" :key="i">
            <span>{{ model.features[i].label }} <output>{{ row[i] }}</output></span>
            <input v-model.number="row[i]" type="range" :min="model.features[i].min" :max="model.features[i].max" :step="model.features[i].step">
          </label>
          <label>Attended (label)<select v-model.number="row[labelIndex]"><option :value="0">No</option><option :value="1">Yes</option></select></label>
        </div>
      </div>
      <div class="dataset-result">
        <p class="result-text">{{ attended }} / {{ rows.length }} attended</p>
        <div class="split-bar" aria-hidden="true"><span :style="{ flex: attended }"></span><span :style="{ flex: rows.length - attended }"></span></div>
        <p class="muted">Editing an input changes the selected record. Editing the outcome changes the displayed class balance.</p>
        <p class="small muted">Sample edits are temporary and the trained tree stays fixed.</p>
      </div>
    </div>
  </section>

  <section v-else-if="kind === 'task'" class="experiment" aria-label="Classification or regression visualiser">
    <p class="eyebrow">ILLUSTRATIVE EXAMPLE / SCRIPTED OUTPUT</p>
    <div class="experiment-grid">
      <div class="controls-grid">
        <label>Prediction target
          <select v-model="task"><option value="classification">Did one person attend?</option><option value="regression">How many people will attend?</option></select>
        </label>
        <label><span>Event duration (min) <output>{{ duration }}</output></span><input v-model.number="duration" type="range" min="30" max="180" step="15"></label>
      </div>
      <div>
        <p class="result-text">{{ task === 'classification' ? (duration <= 90 ? 'Attend' : 'Miss') : Math.round(70 - duration * .25) + ' people' }}</p>
        <p class="muted">{{ task === 'classification' ? 'Two classes. The sample rule changes its output above 90 minutes. Evaluate with a confusion matrix.' : 'A numeric target. The scripted estimate drops by about one person per four minutes. Evaluate with a numerical error such as mean absolute error.' }}</p>
      </div>
    </div>
  </section>

  <section v-else-if="kind === 'split'" class="experiment" aria-label="Dataset split simulator">
    <p class="eyebrow">MATHEMATICAL SIMULATION / {{ total }} RECORDS</p>
    <div class="controls-grid">
      <label><span>Training share <output>{{ train }}%</output></span><input :value="train" type="range" min="20" max="80" @input="updateTrain(Number($event.target.value))"></label>
      <label><span>Validation share <output>{{ validation }}%</output></span><input v-model.number="validation" type="range" min="5" :max="90 - train"></label>
    </div>
    <div class="split-bar" aria-hidden="true"><span v-for="(count, i) in splits" :key="i" :style="{ flex: count }"></span></div>
    <div class="split-legend"><p v-for="(label, i) in splitLabels" :key="label"><strong>{{ label }}</strong> {{ splits[i] }} rows</p></div>
    <p class="muted">The simulator rounds train and validation down, then sends the remaining rows to test. The Python lab also stratifies by the label.</p>
  </section>

  <section v-else-if="kind === 'depth'" class="experiment" aria-label="Model complexity simulator">
    <p class="eyebrow">PRECOMPUTED / TREES FITTED IN PYTHON</p>
    <label class="control-label"><span>Maximum depth <output>{{ depth.depth ?? 'Unlimited' }}</output></span><input v-model.number="depthIndex" type="range" min="0" :max="model.depthScores.length - 1"></label>
    <div class="depth-figure">
      <div class="depth-scale" aria-hidden="true"><span>100%</span><span>50%</span><span>0%</span></div>
      <div class="depth-chart" role="group" aria-label="Actual accuracies by depth">
        <div v-for="(entry, i) in model.depthScores" :key="i" class="depth-col" :class="{ selected: i === depthIndex }">
          <div class="depth-bars" role="img" :aria-label="'Depth ' + (entry.depth ?? 'unlimited') + ': training ' + percent(entry.training) + ', validation ' + percent(entry.validation)">
            <span :style="{ height: percent(entry.training) }"></span>
            <span :style="{ height: percent(entry.validation) }"></span>
          </div>
          <span>{{ entry.depth ?? '∞' }}</span>
        </div>
      </div>
    </div>
    <div class="split-legend">
      <p><i class="depth-key" aria-hidden="true"></i><strong>Train</strong> {{ percent(depth.training) }}</p>
      <p><i class="depth-key validation" aria-hidden="true"></i><strong>Validation</strong> {{ percent(depth.validation) }}</p>
      <p><strong>Actual depth</strong> {{ depth.actualDepth }}</p>
    </div>
    <div class="depth-reveal">
      <button class="button outline" @click="showSelection = !showSelection">{{ showSelection ? 'Hide selection' : 'Reveal selected depth' }}</button>
      <p v-if="showSelection" role="status">Depth {{ model.selection.depth }} had the best validation accuracy. Test results were held back.</p>
    </div>
  </section>

  <section v-else-if="kind === 'matrix'" class="experiment" aria-label="Confusion matrix calculator">
    <p class="eyebrow">{{ editedMatrix ? 'MATHEMATICAL SIMULATION / EDITED COUNTS' : 'TRAINED MODEL / HELD-OUT COUNTS' }}</p>
    <div class="experiment-grid">
      <table class="matrix-table">
        <caption>Rows are actual · columns are predicted</caption>
        <thead><tr><th scope="col">Actual</th><th scope="col">Missed</th><th scope="col">Attended</th></tr></thead>
        <tbody>
          <tr><th scope="row">Missed</th><td><label>TN <input v-model.number="matrix.tn" type="number" min="0" max="9999" step="1" aria-label="True negatives"></label></td><td><label>FP <input v-model.number="matrix.fp" type="number" min="0" max="9999" step="1" aria-label="False positives"></label></td></tr>
          <tr><th scope="row">Attended</th><td><label>FN <input v-model.number="matrix.fn" type="number" min="0" max="9999" step="1" aria-label="False negatives"></label></td><td><label>TP <input v-model.number="matrix.tp" type="number" min="0" max="9999" step="1" aria-label="True positives"></label></td></tr>
        </tbody>
      </table>
      <div>
        <dl v-if="metrics" class="metrics-list" aria-live="polite">
          <div><dt>Accuracy</dt><dd>{{ percent(metrics.accuracy) }}</dd></div>
          <div><dt>Precision</dt><dd>{{ percent(metrics.precision) }}</dd></div>
          <div><dt>Recall</dt><dd>{{ percent(metrics.recall) }}</dd></div>
        </dl>
        <p v-else role="alert">Enter whole numbers from 0 to 9999.</p>
        <p class="small muted">Precision or recall is undefined when its denominator is zero. Held-out majority baseline accuracy was {{ percent(model.baseline) }}.</p>
      </div>
    </div>
  </section>
</template>
