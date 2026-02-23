<template>
  <div class="event-panel">
    <div class="event-panel__header">
      <h2 class="event-panel__title">События</h2>
      <div class="event-panel__actions">
        <span class="event-badge">{{ events.length }}</span>
        <button class="btn-clear" @click="$emit('clear')">Очистить</button>
      </div>
    </div>

    <div class="event-panel__list" ref="listRef">
      <div v-if="events.length === 0" class="event-panel__empty">
        Ожидание событий...<br />
        <small>Выполните действие в любом микросервисе</small>
      </div>

      <EventItem
        v-for="event in events"
        :key="event.eventId"
        :event="event"
      />
    </div>

    <div class="event-panel__stats">
      <div class="stat">
        <span class="stat__dot stat__dot--green" />
        Успешных: <strong>{{ successCount }}</strong>
      </div>
      <div class="stat">
        <span class="stat__dot stat__dot--red" />
        Ошибок: <strong>{{ errorCount }}</strong>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import EventItem from './EventItem.vue'

const props = defineProps({
  events: { type: Array, default: () => [] }
})

defineEmits(['clear'])

const successCount = computed(() =>
  props.events.filter(e => e.eventType === 'SUCCESS').length
)

const errorCount = computed(() =>
  props.events.filter(e => e.eventType === 'ERROR').length
)
</script>

<style scoped>
.event-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--bg-secondary);
}

.event-panel__header {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.event-panel__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.event-panel__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.event-badge {
  font-size: 11px;
  color: var(--text-secondary);
  background: var(--border);
  padding: 1px 8px;
  border-radius: 10px;
  font-family: var(--font-mono);
}

.btn-clear {
  background: none;
  border: 1px solid var(--border-light);
  color: var(--text-secondary);
  padding: 3px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 11px;
  font-family: var(--font-sans);
  transition: border-color 0.2s, color 0.2s;
}

.btn-clear:hover {
  border-color: var(--accent-blue);
  color: var(--accent-blue);
}

.event-panel__list {
  flex: 1;
  overflow-y: auto;
  padding: 6px 8px;
}

.event-panel__list::-webkit-scrollbar {
  width: 5px;
}

.event-panel__list::-webkit-scrollbar-thumb {
  background: var(--border-light);
  border-radius: 3px;
}

.event-panel__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.8;
}

.event-panel__empty small {
  color: var(--text-muted);
  opacity: 0.7;
}

.event-panel__stats {
  padding: 10px 16px;
  border-top: 1px solid var(--border);
  display: flex;
  gap: 20px;
  font-size: 11px;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.stat {
  display: flex;
  align-items: center;
  gap: 5px;
}

.stat strong {
  color: var(--text-primary);
}

.stat__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.stat__dot--green {
  background: var(--accent-green);
}

.stat__dot--red {
  background: var(--accent-red);
}
</style>
