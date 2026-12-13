<script setup>
defineProps({ lesson: Boolean })

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView()
}
</script>

<template>
  <header class="site-header">
    <RouterLink to="/" class="wordmark" aria-label="HawKins Lab home">
      <span class="lab-mark" aria-hidden="true">✳</span>
      <span>HawKins Lab<small>SMU BIA / AI LODGE</small></span>
    </RouterLink>
    <nav v-if="!lesson" aria-label="Site">
      <a href="#curriculum" @click.prevent="scrollToSection('curriculum')">Curriculum</a>
      <a href="#project-hawk" @click.prevent="scrollToSection('project-hawk')">Project HAWK</a>
    </nav>
    <RouterLink v-else to="/" class="header-return">← Course overview</RouterLink>
    <span v-if="!lesson" class="header-caption">AI LEARNING HUB</span>
  </header>
</template>
