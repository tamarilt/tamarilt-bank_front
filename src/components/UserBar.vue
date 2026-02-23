<template>
  <div class="user-bar">
    <div class="user-bar__label">Пользователи</div>
    <div class="user-bar__list">
      <TransitionGroup name="user-slide">
        <UserCard
          v-for="user in recentUsers"
          :key="user.id"
          :user="user"
          :changed-fields="getUserChangedFields(user.id)"
          :is-selected="selectedUserId === user.id"
          @click="$emit('select-user', user)"
        />
      </TransitionGroup>
      <div v-if="recentUsers.length === 0" class="user-bar__empty">
        Нет активных пользователей
      </div>
    </div>
  </div>
</template>

<script setup>
import UserCard from './UserCard.vue'
import { useUserStore } from '../composables/useUserStore'

defineProps({
  selectedUserId: { type: String, default: null }
})

defineEmits(['select-user'])

const { recentUsers, getUserChangedFields } = useUserStore()
</script>

<style scoped>
.user-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 16px;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
  overflow: hidden;
  height: 72px;
}

.user-bar__label {
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  white-space: nowrap;
  flex-shrink: 0;
}

.user-bar__list {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  flex: 1;
  padding: 2px 0;
  scroll-behavior: smooth;
}

.user-bar__list::-webkit-scrollbar {
  height: 3px;
}

.user-bar__list::-webkit-scrollbar-thumb {
  background: var(--border-light);
  border-radius: 2px;
}

.user-bar__empty {
  font-size: 11px;
  color: var(--text-muted);
  white-space: nowrap;
}

/* Анимация появления */
.user-slide-enter-active {
  transition: all 0.4s ease;
}
.user-slide-leave-active {
  transition: all 0.3s ease;
}
.user-slide-enter-from {
  opacity: 0;
  transform: translateX(30px) scale(0.9);
}
.user-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px) scale(0.9);
}
.user-slide-move {
  transition: transform 0.4s ease;
}
</style>
