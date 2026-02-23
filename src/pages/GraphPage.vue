<template>
  <main class="graph-page">
    <!-- Левая панель действий -->
    <ActionPanel
      :selected-user="selectedUser"
      @action-done="onActionDone"
    />

    <!-- Центр — граф -->
    <div class="graph-page__center">
      <!-- Верхняя полоса пользователей -->
      <UserBar
        :selected-user-id="selectedUser?.id"
        @select-user="selectUser"
      />

      <div class="graph-page__canvas">
        <ServiceGraph :node-states="nodeStates" />
      </div>
    </div>

    <!-- Правая панель событий -->
    <aside class="graph-page__sidebar">
      <EventPanel :events="ws.events" @clear="ws.clearEvents" />
    </aside>
  </main>
</template>

<script setup>
import { inject, watch, ref } from 'vue'
import ServiceGraph from '../components/ServiceGraph.vue'
import EventPanel from '../components/EventPanel.vue'
import ActionPanel from '../components/ActionPanel.vue'
import UserBar from '../components/UserBar.vue'
import { useNodeState } from '../composables/useNodeState'

const ws = inject('ws')
const { nodeStates, flashEvent } = useNodeState()

const selectedUser = ref(null)

watch(() => ws.lastEvent.value, (event) => {
  if (event) flashEvent(event)
})

function selectUser(user) {
  selectedUser.value = user
}

function onActionDone({ type, user }) {
  // Автовыбираем пользователя после регистрации
  if (type === 'register' && user) {
    selectedUser.value = user
  }
}
</script>

<style scoped>
.graph-page {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.graph-page__center {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.graph-page__canvas {
  flex: 1;
  position: relative;
}

.graph-page__sidebar {
  width: 340px;
  flex-shrink: 0;
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
}
</style>
