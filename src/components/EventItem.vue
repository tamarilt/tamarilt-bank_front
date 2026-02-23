<template>
  <div class="event-item" :class="event.eventType">
    <div class="event-item__header">
      <span class="event-item__service">{{ event.serviceName }}</span>
      <span class="event-item__time">{{ formattedTime }}</span>
    </div>

    <div class="event-item__body">
      <span class="event-item__action">{{ formattedAction }}</span>
      <span class="event-item__type" :class="event.eventType">
        {{ event.eventType }}
      </span>
    </div>

    <div v-if="detailsText" class="event-item__details">
      {{ detailsText }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  event: { type: Object, required: true }
})

const formattedTime = computed(() => {
  if (!props.event.timestamp) return '--:--:--'
  return props.event.timestamp.substring(11, 19)
})

const formattedAction = computed(() => {
  if (!props.event.action) return ''
  return props.event.action
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase())
})

const detailsText = computed(() => {
  if (!props.event.details) return ''
  return Object.entries(props.event.details)
    .map(([k, v]) => `${k}: ${v}`)
    .join(' · ')
})
</script>

<style scoped>
.event-item {
  padding: 9px 12px;
  margin-bottom: 4px;
  border-radius: 6px;
  background: var(--bg-card);
  border-left: 3px solid var(--border-light);
  font-size: 12px;
  animation: slide-in 0.25s ease-out;
}

.event-item.SUCCESS {
  border-left-color: var(--accent-green);
}

.event-item.ERROR {
  border-left-color: var(--accent-red);
}

.event-item__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3px;
}

.event-item__service {
  font-weight: 600;
  color: var(--accent-blue);
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.event-item__time {
  color: var(--text-muted);
  font-size: 10px;
  font-family: var(--font-mono);
}

.event-item__body {
  display: flex;
  align-items: center;
  gap: 8px;
}

.event-item__action {
  color: var(--text-primary);
  font-weight: 500;
  font-size: 12px;
}

.event-item__type {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 3px;
  text-transform: uppercase;
}

.event-item__type.SUCCESS {
  color: var(--accent-green);
  background: rgba(63, 185, 80, 0.1);
}

.event-item__type.ERROR {
  color: var(--accent-red);
  background: rgba(248, 81, 73, 0.1);
}

.event-item__details {
  margin-top: 4px;
  color: var(--text-secondary);
  font-size: 10px;
  font-family: var(--font-mono);
  word-break: break-all;
  line-height: 1.5;
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
