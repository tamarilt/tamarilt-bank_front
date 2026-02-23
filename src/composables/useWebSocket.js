import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Composable для WebSocket-подключения к demonstration-service.
 * Автопереподключение, парсинг событий, реактивное состояние.
 */
export function useWebSocket() {
  const connected = ref(false)
  const events = ref([])
  const lastEvent = ref(null)

  let socket = null
  let reconnectTimer = null
  const MAX_EVENTS = 300
  const RECONNECT_DELAY = 3000

  function getWsUrl() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const host = window.location.host
    return `${protocol}//${host}/ws/events`
  }

  function connect() {
    if (socket && socket.readyState <= WebSocket.OPEN) return

    try {
      socket = new WebSocket(getWsUrl())

      socket.onopen = () => {
        connected.value = true
        clearTimeout(reconnectTimer)
      }

      socket.onmessage = (msg) => {
        try {
          const event = JSON.parse(msg.data)
          if (event.type === 'pong') return

          lastEvent.value = event
          events.value.unshift(event)

          if (events.value.length > MAX_EVENTS) {
            events.value.length = MAX_EVENTS
          }
        } catch {
          // ignore malformed messages
        }
      }

      socket.onclose = () => {
        connected.value = false
        scheduleReconnect()
      }

      socket.onerror = () => {
        socket?.close()
      }
    } catch {
      scheduleReconnect()
    }
  }

  function scheduleReconnect() {
    clearTimeout(reconnectTimer)
    reconnectTimer = setTimeout(connect, RECONNECT_DELAY)
  }

  function clearEvents() {
    events.value = []
    lastEvent.value = null
  }

  onMounted(connect)

  onUnmounted(() => {
    clearTimeout(reconnectTimer)
    socket?.close()
    socket = null
  })

  return {
    connected,
    events,
    lastEvent,
    clearEvents
  }
}
