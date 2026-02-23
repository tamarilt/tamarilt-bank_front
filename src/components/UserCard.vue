<template>
  <div
    class="user-card"
    :class="{ 'is-selected': isSelected, 'is-new': isNew }"
    @click="$emit('click')"
  >
    <!-- Аватар -->
    <div class="user-card__avatar" :style="{ background: avatarColor }">
      {{ initials }}
    </div>

    <!-- Инфо -->
    <div class="user-card__info">
      <span class="user-card__name" :class="{ highlight: changedFields.has('username') }">
        {{ user.username }}
      </span>
      <span class="user-card__meta">
        <span :class="{ highlight: changedFields.has('balance') }">
          {{ accountsSummary }}
        </span>
      </span>
    </div>

    <!-- Бейдж действий -->
    <span v-if="user.actionCount > 0" class="user-card__badge">
      {{ user.actionCount }}
    </span>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'

const props = defineProps({
  user: { type: Object, required: true },
  changedFields: { type: Set, default: () => new Set() },
  isSelected: { type: Boolean, default: false }
})

defineEmits(['click'])

const isNew = ref(true)
onMounted(() => {
  setTimeout(() => { isNew.value = false }, 2500)
})

const initials = computed(() => {
  return props.user.username.substring(0, 2).toUpperCase()
})

const avatarColor = computed(() => {
  // Простой хэш для цвета
  let hash = 0
  for (const ch of props.user.id) {
    hash = ch.charCodeAt(0) + ((hash << 5) - hash)
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 55%, 40%)`
})

const accountsSummary = computed(() => {
  const accs = props.user.accounts
  if (accs.length === 0) return 'Нет счетов'
  const total = accs.reduce((s, a) => s + (Number(a.balance) || 0), 0)
  return `${accs.length} сч. · ${formatMoney(total)}`
})

function formatMoney(n) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  }).format(n)
}
</script>

<style scoped>
.user-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.3s;
  min-width: 160px;
}

.user-card:hover {
  border-color: var(--accent-blue);
  background: rgba(88, 166, 255, 0.05);
}

.user-card.is-selected {
  border-color: var(--accent-blue);
  background: rgba(88, 166, 255, 0.08);
  box-shadow: 0 0 0 1px var(--accent-blue);
}

.user-card.is-new {
  animation: card-flash 2s ease;
}

@keyframes card-flash {
  0% { box-shadow: 0 0 12px rgba(63, 185, 80, 0.6); border-color: var(--accent-green); }
  100% { box-shadow: none; }
}

.user-card__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.user-card__info {
  display: flex;
  flex-direction: column;
  gap: 1px;
  overflow: hidden;
}

.user-card__name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  transition: color 0.3s;
}

.user-card__meta {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.highlight {
  color: var(--accent-green) !important;
  transition: color 0.3s;
}

.user-card__badge {
  background: var(--accent-blue);
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-left: auto;
}
</style>
