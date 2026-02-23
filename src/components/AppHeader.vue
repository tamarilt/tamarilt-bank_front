<template>
  <header class="header">
    <div class="header__brand">
      <h1 class="header__title">TamariltBank</h1>
      <span class="header__subtitle">Микросервисы</span>
    </div>

    <div class="header__status">
      <span class="status-dot" :class="{ connected }" />
      <span class="status-text">{{ connected ? 'Подключено' : 'Отключено' }}</span>
    </div>
  </header>
</template>

<script setup>
defineProps({
  connected: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 52px;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.header__brand {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.header__title {
  font-size: 17px;
  font-weight: 600;
  color: var(--accent-blue);
  letter-spacing: 0.3px;
}

.header__subtitle {
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 400;
}

.header__status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-red);
  transition: background 0.3s ease;
}

.status-dot.connected {
  background: var(--accent-green);
  box-shadow: 0 0 6px rgba(63, 185, 80, 0.6);
}

.status-text {
  font-family: var(--font-mono);
  font-size: 11px;
}
</style>
