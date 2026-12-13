<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SiteHeader from '../components/layouts/SiteHeader.vue'
import SlideRenderer from '../components/presentation/SlideRenderer.vue'
import { availableLessons } from '../lessons/index.js'
import { useProgress } from '../stores/progress.js'
import '../styles/lesson.css'

const route = useRoute()
const router = useRouter()
const { progress, visit, clear } = useProgress()
const preview = computed(() => route.query.preview === '1')
const lesson = computed(() => availableLessons[route.params.week])
const total = computed(() => lesson.value?.slides.length ?? 0)
const slideNumber = computed(() => Math.min(total.value || 1, Math.max(1, Number(route.params.slide) || 1)))
const slide = computed(() => lesson.value?.slides[slideNumber.value - 1])
const entered = computed(() => (progress[lesson.value?.id]?.seen ?? []).filter(n => n >= 1 && n <= total.value).length)
const workspace = ref(null)
const deck = ref(null)
const dialog = ref(null)
const panel = ref('')
const revision = ref(0)
const fullscreen = ref(false)
const status = ref('')
const base = import.meta.env.BASE_URL

watch([lesson, () => route.params.slide], async ([current]) => {
  if (!current) {
    router.replace({ name: 'home' })
    return
  }
  if (route.params.slide && String(slideNumber.value) !== route.params.slide) {
    router.replace(locationFor(slideNumber.value))
    return
  }
  if (preview.value) return
  visit(current.id, slideNumber.value)
  status.value = ''
  await nextTick()
  deck.value?.querySelector('h1')?.focus({ preventScroll: true })
  if (fullscreen.value) workspace.value?.scrollTo({ top: 0 })
  else window.scrollTo({ top: 0 })
}, { immediate: true })

function locationFor(number) {
  return { name: 'lesson', params: { week: lesson.value.id, slide: number } }
}
function go(number) {
  if (number < 1 || number > total.value || !Number.isInteger(number)) return
  closePanel()
  router.push(locationFor(number))
}
function resetSlide() {
  revision.value++
  status.value = 'Slide reset.'
}
function restart() {
  clear(lesson.value.id)
  if (slideNumber.value === 1) visit(lesson.value.id, 1)
  resetSlide()
  go(1)
}
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await workspace.value.requestFullscreen()
  } catch {
    status.value = 'Fullscreen is unavailable in this browser window.'
  }
}
function trackFullscreen() {
  fullscreen.value = document.fullscreenElement === workspace.value
}
function openPanel(name) {
  panel.value = name
  if (!dialog.value.open) dialog.value.showModal()
}
function closePanel() {
  if (dialog.value?.open) dialog.value.close()
}
function handleKey(event) {
  if (preview.value || event.repeat || event.altKey || event.ctrlKey || event.metaKey || dialog.value?.open) return
  if (event.target.closest('a, button, input, select, textarea, summary, [contenteditable], [role="slider"]')) return
  const key = event.key.toLowerCase()
  if (key === 'arrowright' || key === ' ') { event.preventDefault(); go(slideNumber.value + 1) }
  if (key === 'arrowleft') { event.preventDefault(); go(slideNumber.value - 1) }
  if (key === 'f') toggleFullscreen()
  if (key === 'o') openPanel('overview')
  if (key === 'r') resetSlide()
}
onMounted(() => {
  document.addEventListener('fullscreenchange', trackFullscreen)
  window.addEventListener('keydown', handleKey)
})
onUnmounted(() => {
  document.removeEventListener('fullscreenchange', trackFullscreen)
  window.removeEventListener('keydown', handleKey)
})
</script>

<template>
  <SiteHeader v-if="!preview" lesson />
  <main v-if="slide" ref="workspace" class="lesson-shell" :class="{ preview }">
    <div v-if="!preview" class="lesson-top">
      <p class="eyebrow">WEEK {{ String(lesson.number).padStart(2, '0') }} / {{ lesson.title.toUpperCase() }}</p>
      <div class="lesson-tools">
        <button class="tool-button" @click="openPanel('overview')">Overview <kbd>O</kbd></button>
        <button class="tool-button" @click="openPanel('resources')">Resources</button>
        <button class="tool-button" @click="openPanel('shortcuts')" aria-label="Keyboard shortcuts">Shortcuts</button>
        <button class="tool-button" @click="toggleFullscreen">{{ fullscreen ? 'Exit fullscreen' : 'Fullscreen' }} <kbd>F</kbd></button>
      </div>
    </div>
    <div v-if="!preview" class="slide-progress" role="progressbar" aria-label="Position in lesson" :aria-valuenow="slideNumber" :aria-valuemax="total" aria-valuemin="1"><span :style="{ width: 100 * slideNumber / total + '%' }"></span></div>
    <div ref="deck" class="deck">
      <SlideRenderer :key="slide.id + '-' + revision" :slide="slide" :resources="lesson.resources" :simulation="lesson.simulation" />
    </div>
    <div v-if="!preview" class="lesson-bottom">
      <div class="lesson-tools">
        <button class="button outline" :disabled="slideNumber === 1" @click="go(slideNumber - 1)">← Previous</button>
        <button v-if="slideNumber < total" class="button primary" @click="go(slideNumber + 1)">Next →</button>
        <RouterLink v-else to="/" class="button primary">Course overview ↗</RouterLink>
      </div>
      <p class="slide-counter"><strong>{{ String(slideNumber).padStart(2, '0') }}</strong> / {{ total }}</p>
      <div class="lesson-tools">
        <button class="tool-button" @click="resetSlide">Reset slide <kbd>R</kbd></button>
        <button class="tool-button" @click="openPanel('restart')">Restart</button>
      </div>
    </div>
    <p class="sr-only" role="status">{{ status }}</p>
    <dialog ref="dialog" class="lesson-dialog" aria-labelledby="panel-title" @close="panel = ''">
      <header>
        <h2 id="panel-title">{{ { overview: 'Slide overview', shortcuts: 'Keyboard shortcuts', resources: 'Student resources', restart: 'Restart lesson' }[panel] }}</h2>
        <button class="button outline" autofocus @click="closePanel">Close</button>
      </header>
      <template v-if="panel === 'overview'">
        <p class="muted">{{ entered }} of {{ total }} slides visited on this device.</p>
        <ol class="overview-list">
          <li v-for="(item, i) in lesson.slides" :key="item.id">
            <button :aria-current="i + 1 === slideNumber ? 'step' : undefined" @click="go(i + 1)"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ item.title }}</button>
          </li>
        </ol>
      </template>
      <dl v-else-if="panel === 'shortcuts'" class="shortcut-list">
        <div><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Previous or next slide</dd></div>
        <div><dt><kbd>Space</kbd></dt><dd>Next slide</dd></div>
        <div><dt><kbd>F</kbd></dt><dd>Toggle fullscreen</dd></div>
        <div><dt><kbd>O</kbd></dt><dd>Open slide overview</dd></div>
        <div><dt><kbd>R</kbd></dt><dd>Reset active slide</dd></div>
        <div><dt><kbd>Esc</kbd></dt><dd>Close a dialog or exit browser fullscreen</dd></div>
      </dl>
      <ul v-else-if="panel === 'resources'" class="resource-list">
        <li v-for="item in lesson.resources" :key="item.path"><a class="text-link" :href="base + item.path" download>{{ item.label }} ↓</a></li>
      </ul>
      <template v-else-if="panel === 'restart'">
        <p class="muted">Return to the first slide and reset this lesson’s visit history on this device.</p>
        <button class="button primary" @click="restart">Restart from slide 1</button>
      </template>
    </dialog>
  </main>
</template>
