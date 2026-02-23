<template>
  <g class="node-icon">
    <!-- Shield (API Gateway) -->
    <template v-if="type === 'shield'">
      <path
        :d="`M${x} ${y - hs} L${x + hs} ${y - hs * 0.4} L${x + hs} ${y + hs * 0.3}
              Q${x + hs} ${y + hs} ${x} ${y + hs}
              Q${x - hs} ${y + hs} ${x - hs} ${y + hs * 0.3}
              L${x - hs} ${y - hs * 0.4} Z`"
        fill="none" :stroke="color" stroke-width="1.5"
      />
    </template>

    <!-- User -->
    <template v-else-if="type === 'user'">
      <circle :cx="x" :cy="y - hs * 0.3" :r="hs * 0.35" fill="none" :stroke="color" stroke-width="1.5" />
      <path
        :d="`M${x - hs * 0.6} ${y + hs * 0.7}
              Q${x - hs * 0.6} ${y + hs * 0.1} ${x} ${y + hs * 0.1}
              Q${x + hs * 0.6} ${y + hs * 0.1} ${x + hs * 0.6} ${y + hs * 0.7}`"
        fill="none" :stroke="color" stroke-width="1.5"
      />
    </template>

    <!-- Wallet (Account) -->
    <template v-else-if="type === 'wallet'">
      <rect
        :x="x - hs" :y="y - hs * 0.6"
        :width="size" :height="hs * 1.4"
        rx="2" fill="none" :stroke="color" stroke-width="1.5"
      />
      <circle :cx="x + hs * 0.4" :cy="y + hs * 0.05" :r="hs * 0.2" :fill="color" />
    </template>

    <!-- Transfer (Transaction) -->
    <template v-else-if="type === 'transfer'">
      <line
        :x1="x - hs" :y1="y - hs * 0.3"
        :x2="x + hs * 0.6" :y2="y - hs * 0.3"
        :stroke="color" stroke-width="1.5"
      />
      <polygon
        :points="`${x + hs * 0.6},${y - hs * 0.55} ${x + hs},${y - hs * 0.3} ${x + hs * 0.6},${y - hs * 0.05}`"
        :fill="color"
      />
      <line
        :x1="x + hs" :y1="y + hs * 0.3"
        :x2="x - hs * 0.6" :y2="y + hs * 0.3"
        :stroke="color" stroke-width="1.5"
      />
      <polygon
        :points="`${x - hs * 0.6},${y + hs * 0.05} ${x - hs},${y + hs * 0.3} ${x - hs * 0.6},${y + hs * 0.55}`"
        :fill="color"
      />
    </template>

    <!-- Hexagon (Kafka) -->
    <template v-else-if="type === 'hexagon'">
      <polygon :points="hexPoints" fill="none" :stroke="color" stroke-width="1.5" />
    </template>

    <!-- Eye (Demonstration) -->
    <template v-else-if="type === 'eye'">
      <ellipse :cx="x" :cy="y" :rx="hs" :ry="hs * 0.55" fill="none" :stroke="color" stroke-width="1.5" />
      <circle :cx="x" :cy="y" :r="hs * 0.25" :fill="color" />
    </template>

    <!-- Fallback -->
    <template v-else>
      <circle :cx="x" :cy="y" :r="hs" fill="none" :stroke="color" stroke-width="1.5" />
    </template>
  </g>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  type:  { type: String, required: true },
  x:     { type: Number, required: true },
  y:     { type: Number, required: true },
  color: { type: String, required: true },
  size:  { type: Number, default: 16 }
})

const hs = computed(() => props.size / 2)

const hexPoints = computed(() => {
  const pts = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6
    pts.push(`${props.x + hs.value * Math.cos(angle)},${props.y + hs.value * Math.sin(angle)}`)
  }
  return pts.join(' ')
})
</script>
