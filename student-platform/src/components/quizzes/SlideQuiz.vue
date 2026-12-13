<script setup>
import { computed, reactive, ref } from 'vue'
import { scoreQuiz } from '../../utils/learning.js'

const props = defineProps({ questions: { type: Array, required: true } })
const index = ref(0)
const answers = reactive({})
const question = computed(() => props.questions[index.value])
const submitted = computed(() => Object.keys(answers).length === props.questions.length)
const score = computed(() => scoreQuiz(props.questions, answers))
const selected = ref(null)

function choose() {
  if (selected.value === null || index.value in answers) return
  answers[index.value] = selected.value
}
function next() {
  index.value++
  selected.value = null
}
function retry() {
  for (const i of Object.keys(answers)) delete answers[i]
  index.value = 0
  selected.value = null
}
</script>

<template>
  <section class="experiment quiz" aria-label="Quiz">
    <p class="eyebrow">QUESTION {{ index + 1 }} / {{ questions.length }}</p>
    <fieldset>
      <legend>{{ question.prompt }}</legend>
      <label v-for="(option, i) in question.choices" :key="option" class="choice">
        <input v-model="selected" type="radio" :name="'quiz-' + index" :value="i" :disabled="index in answers">
        {{ option }}
      </label>
    </fieldset>
    <div v-if="index in answers" class="feedback" role="status">
      <strong>{{ answers[index] === question.correct ? 'Correct.' : 'Try this reasoning.' }}</strong>
      {{ question.explanation }}
      <p v-if="submitted"><strong>Score {{ score }} / {{ questions.length }}</strong></p>
    </div>
    <div class="button-row">
      <button v-if="!(index in answers)" class="button primary" :disabled="selected === null" @click="choose">Check answer</button>
      <button v-else-if="!submitted" class="button primary" @click="next">Next question →</button>
      <button v-else class="button outline" @click="retry">Retry quiz</button>
    </div>
  </section>
</template>
