<script setup>
defineProps({ kind: { type: String, required: true } })
</script>

<template>
  <div class="lesson-diagram" role="group" aria-label="Concept diagram">
    <div v-if="kind === 'family'" class="family-diagram">
      <strong>Artificial intelligence</strong><div><strong>Machine learning</strong><div>Deep learning</div></div>
      <p>Generative AI can use deep learning.</p>
    </div>
    <template v-else-if="kind === 'training'">
      <div class="flow-row"><span>Features + labels</span><span aria-hidden="true">→</span><strong>Train</strong><span aria-hidden="true">→</span><span>Fitted model</span></div>
      <div class="flow-row"><span>New features</span><span aria-hidden="true">→</span><strong>Infer</strong><span aria-hidden="true">→</span><span>Prediction</span></div>
    </template>
    <div v-else class="illustrated-tree"><div>Interest ≤ 3?</div><span aria-hidden="true">↙ &emsp; ↘</span><div><span>Yes → Miss</span><span>No → Attend</span></div><p class="small muted">Illustrative tree with one split.</p></div>
  </div>
</template>
