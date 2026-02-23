<template>
  <line
    :x1="edge.x1"
    :y1="edge.y1"
    :x2="edge.x2"
    :y2="edge.y2"
    class="graph-edge"
    :class="[edgeTypeClass, stateClass]"
    :stroke-dasharray="edge.type === 'kafka' ? '6,4' : 'none'"
    :marker-end="markerEnd"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  edge:      { type: Object, required: true },
  fromState: { type: String, default: null },
  toState:   { type: String, default: null }
})

const edgeTypeClass = computed(() =>
  props.edge.type === 'kafka' ? 'edge--kafka' : 'edge--http'
)

/** Ребро подсвечивается если хотя бы один из его концов активен */
const activeState = computed(() => {
  if (props.fromState === 'error' || props.toState === 'error') return 'error'
  if (props.fromState === 'success' || props.toState === 'success') return 'success'
  return null
})

const stateClass = computed(() => {
  if (activeState.value === 'success') return 'is-success'
  if (activeState.value === 'error') return 'is-error'
  return ''
})

const markerEnd = computed(() => {
  if (activeState.value === 'success') return 'url(#arrow-green)'
  if (activeState.value === 'error') return 'url(#arrow-red)'
  return 'url(#arrow)'
})
</script>

<style scoped>
.graph-edge {
  stroke: var(--border);
  stroke-width: 1.5;
  transition: stroke 0.2s ease, stroke-width 0.2s ease;
}

.graph-edge.is-success {
  stroke: var(--accent-green);
  stroke-width: 2.5;
}

.graph-edge.is-error {
  stroke: var(--accent-red);
  stroke-width: 2.5;
}
</style>
