<script setup>
import { computed, reactive } from 'vue'
import { predictTree } from '../../utils/learning.js'

const props = defineProps({ model: { type: Object, required: true } })
const features = reactive({
  ticket_price: 5, friends: 3, food: 1, travel_minutes: 35, duration: 90,
  weekend: 0, interest: 3, workload: 3, category: 0, prior_attendance: 2,
})
const result = computed(() => predictTree(props.model, features))
</script>

<template>
  <section class="experiment" aria-label="Attendance decision tree">
    <p class="eyebrow">TRAINED MODEL / SYNTHETIC DATA</p>
    <div class="experiment-grid tree-panel">
      <div>
        <div class="controls-grid">
          <label v-for="field in model.features" :key="field.key">
            <span>{{ field.label }}<output v-if="!field.categories">{{ features[field.key] }}</output></span>
            <select v-if="field.categories" v-model.number="features[field.key]">
              <option v-for="(name, i) in field.categories" :key="name" :value="i">{{ name }}</option>
            </select>
            <input v-else v-model.number="features[field.key]" type="range" :min="field.min" :max="field.max" :step="field.step">
          </label>
        </div>
        <p class="small muted">Depth {{ model.selection.actualDepth }}. Some inputs have no effect on the current path.</p>
      </div>
      <div class="tree-result">
        <p class="eyebrow">PREDICTION</p>
        <p class="result-text" role="status">{{ result.prediction ? 'Attended' : 'Did not attend' }}</p>
        <p class="small muted">Leaf {{ result.leaf.id }} · {{ result.leaf.yes }} yes / {{ result.leaf.no }} no (training examples)</p>
        <ol class="tree-path">
          <li v-for="node in result.path" :key="node.id">
            <strong>{{ node.field.label }} {{ node.leftTaken ? '≤' : '>' }} {{ node.threshold }}</strong>
            <span>input {{ node.input }} · {{ node.leftTaken ? 'left' : 'right' }}</span>
          </li>
        </ol>
        <p class="small muted">A leaf vote is evidence from this fictional sample. Categories use the numeric codes shown by branch inputs.</p>
      </div>
    </div>
  </section>
</template>
