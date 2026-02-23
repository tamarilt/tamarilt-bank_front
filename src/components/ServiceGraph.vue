<template>
  <svg
    ref="svgRef"
    class="service-graph"
    :viewBox="`0 0 ${viewBox.w} ${viewBox.h}`"
    preserveAspectRatio="xMidYMid meet"
  >
    <defs>
      <!-- Стрелки -->
      <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill="var(--border-light)" />
      </marker>
      <marker id="arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill="var(--accent-green)" />
      </marker>
      <marker id="arrow-red" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill="var(--accent-red)" />
      </marker>
    </defs>

    <!-- Рёбра -->
    <GraphEdge
      v-for="(edge, i) in edgesWithCoords"
      :key="i"
      :edge="edge"
      :from-state="nodeStates[edge.from]"
      :to-state="nodeStates[edge.to]"
    />

    <!-- Ноды -->
    <GraphNode
      v-for="node in nodesWithCoords"
      :key="node.id"
      :node="node"
      :state="nodeStates[node.id]"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { SERVICE_NODES, SERVICE_EDGES } from '../config/services'
import GraphNode from './GraphNode.vue'
import GraphEdge from './GraphEdge.vue'

const props = defineProps({
  nodeStates: {
    type: Object,
    default: () => ({})
  }
})

const viewBox = { w: 900, h: 560 }

/** Расчёт координат нод по row/col */
const nodesWithCoords = computed(() => {
  const colWidth = 260
  const rowHeight = 200
  const offsetX = 120
  const offsetY = 90

  return SERVICE_NODES.map(node => ({
    ...node,
    x: offsetX + node.col * colWidth,
    y: offsetY + node.row * rowHeight
  }))
})

/** Рёбра с вычисленными start/end координатами */
const edgesWithCoords = computed(() => {
  const nodeMap = {}
  nodesWithCoords.value.forEach(n => { nodeMap[n.id] = n })

  const NODE_RADIUS = 34

  return SERVICE_EDGES.map(edge => {
    const from = nodeMap[edge.from]
    const to = nodeMap[edge.to]
    if (!from || !to) return null

    const dx = to.x - from.x
    const dy = to.y - from.y
    const dist = Math.sqrt(dx * dx + dy * dy)

    return {
      ...edge,
      x1: from.x + (dx / dist) * NODE_RADIUS,
      y1: from.y + (dy / dist) * NODE_RADIUS,
      x2: to.x - (dx / dist) * NODE_RADIUS,
      y2: to.y - (dy / dist) * NODE_RADIUS
    }
  }).filter(Boolean)
})
</script>

<style scoped>
.service-graph {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
