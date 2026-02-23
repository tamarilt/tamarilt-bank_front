import { ref, watch } from 'vue'

/**
 * Composable для отслеживания состояния нод на графе.
 * При получении события нода «загорается» зелёным (SUCCESS) или красным (ERROR)
 * и гаснет через заданное время.
 */
export function useNodeState() {
  /** Map<nodeId, 'success' | 'error' | null> */
  const nodeStates = ref({})
  const timers = {}
  const FLASH_DURATION = 1400

  function flash(nodeId, eventType) {
    const state = eventType === 'SUCCESS' ? 'success' : 'error'
    nodeStates.value = { ...nodeStates.value, [nodeId]: state }

    if (timers[nodeId]) clearTimeout(timers[nodeId])
    timers[nodeId] = setTimeout(() => {
      nodeStates.value = { ...nodeStates.value, [nodeId]: null }
      delete timers[nodeId]
    }, FLASH_DURATION)
  }

  function flashEvent(event) {
    if (!event?.serviceName) return
    flash(event.serviceName, event.eventType)
    // Kafka тоже подсвечивается — через него проходит каждое событие
    flash('kafka', event.eventType)
  }

  return {
    nodeStates,
    flash,
    flashEvent
  }
}
