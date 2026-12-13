<script setup>
import { computed, ref, watchEffect } from 'vue'
import { useCountdown } from '../../composables/useCountdown.js'

const props = defineProps({ minutes: { type: Number, required: true }, shareMinutes: { type: Number, default: 0 } })
const period = ref('improve')
const duration = computed(() => period.value === 'share' ? props.shareMinutes : props.minutes - props.shareMinutes)
const { running, seconds, display, toggle, reset } = useCountdown()
watchEffect(() => reset(duration.value))
</script>

<template>
  <section class="experiment timer" aria-label="Activity countdown">
    <div class="timer-time">
      <p class="eyebrow">ACTIVITY TIMER</p>
      <p class="result-text" role="timer">{{ display }}</p>
      <span v-if="!seconds" role="status">Time is up.</span>
    </div>
    <div class="timer-controls">
      <label v-if="shareMinutes">Phase <select v-model="period"><option value="improve">Improve · {{ minutes - shareMinutes }} min</option><option value="share">Share · {{ shareMinutes }} min</option></select></label>
      <button class="button primary" :disabled="!seconds" @click="toggle">{{ running ? 'Pause' : seconds === duration * 60 ? 'Start' : 'Resume' }}</button>
      <button class="button outline" @click="reset(duration)">Reset timer</button>
    </div>
  </section>
</template>
