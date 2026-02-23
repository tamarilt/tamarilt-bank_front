/**
 * Конфигурация графа микросервисов.
 * Определяет ноды, рёбра и визуальные параметры.
 */

export const SERVICE_NODES = [
  {
    id: 'api-gateway',
    label: 'API Gateway',
    port: 8080,
    color: '#da3633',
    icon: 'shield',
    row: 0,
    col: 1
  },
  {
    id: 'user-service',
    label: 'User Service',
    port: 8081,
    color: '#58a6ff',
    icon: 'user',
    row: 1,
    col: 0
  },
  {
    id: 'account-service',
    label: 'Account Service',
    port: 8082,
    color: '#3fb950',
    icon: 'wallet',
    row: 1,
    col: 1
  },
  {
    id: 'transaction-service',
    label: 'Transaction Service',
    port: 8083,
    color: '#d29922',
    icon: 'transfer',
    row: 1,
    col: 2
  },
  {
    id: 'kafka',
    label: 'Apache Kafka',
    port: 9092,
    color: '#f78166',
    icon: 'hexagon',
    row: 2,
    col: 0.5,
    isInfra: true
  },
  {
    id: 'demonstration-service',
    label: 'Demonstration',
    port: 8085,
    color: '#bc8cff',
    icon: 'eye',
    row: 2,
    col: 1.5
  }
]

export const SERVICE_EDGES = [
  // Gateway → бизнес-сервисы (HTTP)
  { from: 'api-gateway', to: 'user-service', type: 'http' },
  { from: 'api-gateway', to: 'account-service', type: 'http' },
  { from: 'api-gateway', to: 'transaction-service', type: 'http' },

  // Transaction → Account (HTTP)
  { from: 'transaction-service', to: 'account-service', type: 'http' },

  // Все сервисы → Kafka (events, fire-and-forget)
  { from: 'api-gateway', to: 'kafka', type: 'kafka' },
  { from: 'user-service', to: 'kafka', type: 'kafka' },
  { from: 'account-service', to: 'kafka', type: 'kafka' },
  { from: 'transaction-service', to: 'kafka', type: 'kafka' },

  // Kafka → Demonstration (consume)
  { from: 'kafka', to: 'demonstration-service', type: 'kafka' }
]

/** Какие serviceName из событий являются нодами на графе */
export const EVENT_SERVICE_NAMES = new Set(
  SERVICE_NODES.filter(n => !n.isInfra).map(n => n.id)
)
