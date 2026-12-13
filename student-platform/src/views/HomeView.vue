<script setup>
import { computed, ref } from 'vue'
import SiteHeader from '../components/layouts/SiteHeader.vue'
import { weeks } from '../lessons/weeks.js'
import { useProgress } from '../stores/progress.js'

const { progress, clear } = useProgress()
const weekOne = weeks[0]
const resume = computed(() => [...weeks].reverse().find(week => week.status === 'available' && progress[week.id]))
const confirmingReset = ref(false)
const art = import.meta.env.BASE_URL + 'images/research-terminal.png'
const slideCount = week => week.slideCount ?? 0
const visited = week => new Set((progress[week.id]?.seen ?? []).filter(n => n >= 1 && n <= slideCount(week))).size
const lessonRoute = (week, slide = 1) => ({ name: 'lesson', params: { week: week.id, slide } })
</script>

<template>
  <a href="#main" class="skip-link" @click.prevent="$refs.main.focus()">Skip to content</a>
  <SiteHeader />
  <main id="main" ref="main" tabindex="-1">
    <section class="home-hero" aria-labelledby="hero-title">
      <div class="hero-art" aria-hidden="true" :style="{ backgroundImage: 'url(' + art + ')' }"></div>
      <div class="home-container hero-inner">
        <p class="eyebrow"><span class="signal"></span> AN EIGHT-WEEK AI PROGRAMME</p>
        <h1 id="hero-title">HawKins <span>Lab.</span></h1>
        <p class="hero-lead">Learn how AI works by building it.</p>
        <p class="hero-detail">From your first prediction to a hackathon prototype. Eight hands-on sessions, open to every faculty.</p>
        <div class="button-row">
          <RouterLink v-if="resume" :to="lessonRoute(resume, progress[resume.id].last)" class="button primary">Continue Week {{ resume.number }} <span aria-hidden="true">↗</span></RouterLink>
          <RouterLink v-else :to="lessonRoute(weekOne)" class="button primary">Enter Week 01 <span aria-hidden="true">↗</span></RouterLink>
          <a class="button outline" href="#curriculum" @click.prevent="$refs.curriculum.scrollIntoView()">Explore the course <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
    <section id="curriculum" ref="curriculum" class="home-container curriculum">
      <div class="section-heading">
        <div><p class="eyebrow">THE CURRICULUM</p><h2>Inside the lab</h2></div>
        <p>Eight investigations. One project that grows with you.</p>
      </div>
      <ol class="week-list">
        <li v-for="week in weeks" :key="week.id" class="week" :class="{ open: week.status === 'available' }">
          <div class="week-number" :aria-label="'Week ' + week.number">{{ String(week.number).padStart(2, '0') }}</div>
          <div class="week-description">
            <h3>{{ week.title }}</h3>
            <p class="week-question">{{ week.question }}</p>
            <p class="week-objective">{{ week.objective }}</p>
          </div>
          <div class="week-status">
            <template v-if="week.status === 'available'">
              <span class="lesson-state"><i class="signal"></i>{{ visited(week) === slideCount(week) ? 'Completed' : 'Available' }}</span>
              <span v-if="visited(week)" class="muted small">{{ visited(week) }} / {{ slideCount(week) }} slides visited</span>
              <span v-else class="muted small">{{ slideCount(week) }} slides · 120 min</span>
              <RouterLink :to="lessonRoute(week, progress[week.id]?.last ?? 1)" class="text-link">{{ visited(week) ? 'Resume lesson' : 'Open lesson' }} ↗</RouterLink>
            </template>
            <span v-else class="lesson-state muted">Upcoming</span>
          </div>
        </li>
      </ol>
      <div v-if="resume" class="progress-actions">
        <button v-if="!confirmingReset" class="text-link" @click="confirmingReset = true">Reset saved progress</button>
        <template v-else>
          <span>Clear the slide history on this device?</span>
          <button class="button outline" @click="clear(); confirmingReset = false">Clear progress</button>
          <button class="text-link" @click="confirmingReset = false">Cancel</button>
        </template>
      </div>
    </section>
    <section id="project-hawk" class="project-section">
      <div class="home-container project-inner">
        <div><p class="eyebrow">YOUR HACKATHON BUILD</p><h2>Project HAWK</h2></div>
        <div>
          <p>Each week adds a reusable part to your AI toolkit. Bring at least two capabilities together in a prototype and show where it helps, how you evaluated it and what happens when it fails.</p>
          <ol class="project-steps"><li v-for="week in weeks" :key="week.id">{{ week.verb }}</li></ol>
        </div>
      </div>
    </section>
  </main>
  <footer class="site-footer"><div class="home-container"><strong>HawKins Lab</strong><span>SMU BIA — AI Lodge</span></div></footer>
</template>
