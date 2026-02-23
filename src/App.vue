<template>
  <div class="app">
    <AppHeader :connected="ws.connected" />
    <router-view />
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import { useWebSocket } from './composables/useWebSocket'
import { provide } from 'vue'

const ws = useWebSocket()
provide('ws', ws)
</script>
