<template>
  <div class="action-section" :class="{ 'is-disabled': disabled }">
    <div class="action-section__header" @click="open = !open">
      <span class="action-section__icon">{{ icon }}</span>
      <span class="action-section__title">{{ title }}</span>
      <span class="action-section__chevron" :class="{ 'is-open': open }">▸</span>
    </div>
    <Transition name="section-slide">
      <div v-if="open" class="action-section__body">
        <slot />
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  icon: { type: String, default: '•' },
  disabled: { type: Boolean, default: false }
})

const open = ref(true)
</script>

<style scoped>
.action-section {
  margin-bottom: 6px;
  border-radius: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  overflow: hidden;
  transition: opacity 0.2s;
}

.action-section.is-disabled {
  opacity: 0.45;
  pointer-events: none;
}

.action-section__header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s;
}

.action-section__header:hover {
  background: rgba(255, 255, 255, 0.02);
}

.action-section__icon {
  font-size: 13px;
}

.action-section__title {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-primary);
  flex: 1;
}

.action-section__chevron {
  font-size: 10px;
  color: var(--text-muted);
  transition: transform 0.2s;
}

.action-section__chevron.is-open {
  transform: rotate(90deg);
}

.action-section__body {
  padding: 6px 10px 10px;
  border-top: 1px solid var(--border);
}

.section-slide-enter-active,
.section-slide-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}

.section-slide-enter-from,
.section-slide-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}
</style>
