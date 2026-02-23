<template>
  <g class="graph-node" :class="stateClass">
    <!-- Glow-кольцо (анимируется при state) -->
    <circle
      :cx="node.x"
      :cy="node.y"
      :r="glowRadius"
      class="node-glow"
      :class="stateClass"
    />

    <!-- Основной круг -->
    <circle
      :cx="node.x"
      :cy="node.y"
      :r="nodeRadius"
      class="node-bg"
      :style="{ stroke: node.color }"
    />

    <!-- Иконка -->
    <NodeIcon :type="node.icon" :x="node.x" :y="node.y" :color="node.color" :size="iconSize" />

    <!-- Название -->
    <text
      :x="node.x"
      :y="node.y + nodeRadius + 18"
      class="node-label"
      text-anchor="middle"
    >
      {{ node.label }}
    </text>

    <!-- Порт -->
    <text
      :x="node.x"
      :y="node.y + nodeRadius + 32"
      class="node-port"
      text-anchor="middle"
    >
      :{{ node.port }}
    </text>
  </g>
</template>

<script setup>
import { computed } from 'vue'
import NodeIcon from './NodeIcon.vue'

const props = defineProps({
  node: { type: Object, required: true },
  state: { type: String, default: null }
})

const nodeRadius = computed(() => props.node.isInfra ? 32 : 28)
const glowRadius = computed(() => nodeRadius.value + 14)
const iconSize = computed(() => props.node.isInfra ? 20 : 16)

const stateClass = computed(() => {
  if (props.state === 'success') return 'is-success'
  if (props.state === 'error') return 'is-error'
  return ''
})
</script>

<style scoped>
.node-bg {
  fill: var(--bg-secondary);
  stroke-width: 2;
  transition: stroke-width 0.15s ease;
}

.node-glow {
  fill: none;
  stroke: transparent;
  stroke-width: 2;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.node-label {
  fill: var(--text-secondary);
  font-size: 11px;
  font-weight: 500;
  font-family: var(--font-sans);
}

.node-port {
  fill: var(--text-muted);
  font-size: 9px;
  font-family: var(--font-mono);
}

/* ── Success flash ── */
.graph-node.is-success .node-bg {
  stroke-width: 3;
}

.graph-node.is-success .node-glow {
  stroke: var(--accent-green);
  opacity: 0.7;
  animation: pulse-green 0.7s ease-in-out;
}

/* ── Error flash ── */
.graph-node.is-error .node-bg {
  stroke-width: 3;
}

.graph-node.is-error .node-glow {
  stroke: var(--accent-red);
  opacity: 0.7;
  animation: pulse-red 0.7s ease-in-out;
}

@keyframes pulse-green {
  0%   { opacity: 0.3; r: inherit; }
  40%  { opacity: 0.9; }
  100% { opacity: 0; }
}

@keyframes pulse-red {
  0%   { opacity: 0.3; }
  40%  { opacity: 0.9; }
  100% { opacity: 0; }
}
</style>
