<script setup>
import { ref } from 'vue'
import SlideQuiz from '../quizzes/SlideQuiz.vue'
import LessonDiagram from '../diagrams/LessonDiagram.vue'
import ActivityTimer from './ActivityTimer.vue'

defineProps({
  slide: { type: Object, required: true },
  resources: { type: Array, required: true },
  simulation: { type: [Object, Function] },
})
const predicted = ref('')
const base = import.meta.env.BASE_URL
</script>

<template>
  <article :class="['slide', 'slide-' + slide.type]" :aria-labelledby="slide.id">
    <header class="slide-heading">
      <p v-if="slide.type === 'title'" class="eyebrow">{{ slide.content }}</p>
      <h1 :id="slide.id" tabindex="-1">{{ slide.title }}</h1>
      <p class="slide-lead">{{ slide.lead }}</p>
    </header>

    <SlideQuiz v-if="slide.type === 'quiz'" :questions="slide.content" />
    <component :is="simulation" v-else-if="slide.type === 'simulation'" :kind="slide.demo" />
    <div v-else-if="slide.type === 'comparison'" class="comparison-list">
      <section v-for="[title, description] in slide.content" :key="title"><h2>{{ title }}</h2><p>{{ description }}</p></section>
    </div>
    <template v-else>
      <div v-if="slide.type === 'title'" class="title-art" aria-hidden="true" :style="{ backgroundImage: 'url(' + base + 'images/research-terminal.png)' }"></div>
      <div class="slide-body" :class="{ 'split-content': ['diagram', 'code'].includes(slide.type) }">
        <ul v-if="Array.isArray(slide.content)" class="concept-list">
          <li v-for="item in slide.content" :key="item">{{ item }}</li>
        </ul>
        <LessonDiagram v-if="slide.type === 'diagram'" :kind="slide.demo" />
        <pre v-if="slide.type === 'code'" class="code-sample" aria-label="Code example"><code>{{ slide.code }}</code></pre>
      </div>
      <div v-if="slide.type === 'prediction'" class="button-row" aria-label="Make a private prediction">
        <button v-for="choice in ['Attend', 'Miss']" :key="choice" type="button" class="button" :class="predicted === choice ? 'primary' : 'outline'" :aria-pressed="predicted === choice" @click="predicted = choice">{{ choice }}</button>
        <small v-if="predicted" role="status" class="prediction-note">You chose {{ predicted.toLowerCase() }}. What assumption did you make?</small>
      </div>
      <ActivityTimer v-if="slide.type === 'break' || slide.type === 'activity'" :minutes="slide.minutes" :share-minutes="slide.shareMinutes" />
      <p v-if="slide.showResources" class="slide-resource">
        <a v-for="resource in resources.slice(0, 2)" :key="resource.path" class="text-link" :href="base + resource.path" download>{{ resource.label }} ↓</a>
      </p>
    </template>

    <div v-if="slide.question || slide.reveal" class="reflection">
      <p v-if="slide.question"><strong>Discuss</strong> {{ slide.question }}</p>
      <details v-if="slide.reveal"><summary>Reveal explanation</summary><p>{{ slide.reveal }}</p></details>
    </div>
  </article>
</template>
