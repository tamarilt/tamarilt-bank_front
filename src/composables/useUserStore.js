import { reactive, ref, computed } from 'vue'

/**
 * Глобальное хранилище пользователей.
 * Хранит зарегистрированных пользователей, их токены и счета.
 * Отслеживает последние 8 активных пользователей для верхней панели.
 */

const MAX_RECENT = 8

/** @type {Map<string, UserRecord>} */
const usersMap = reactive(new Map())

/** Порядок последней активности (userId[]) — последний активный в конце */
const activityOrder = ref([])

/** Какие поля изменились у пользователя: Map<userId, Set<fieldName>> */
const changedFields = reactive(new Map())

/**
 * @typedef {Object} UserRecord
 * @property {string} id
 * @property {string} username
 * @property {string} role
 * @property {string} status
 * @property {string|null} accessToken
 * @property {string|null} refreshToken
 * @property {Array} accounts
 * @property {number} actionCount
 */

function createUserRecord(regData) {
  return {
    id: regData.id,
    username: regData.username,
    role: regData.role || 'USER',
    status: regData.status || 'ACTIVE',
    accessToken: regData.accessToken || null,
    refreshToken: regData.refreshToken || null,
    accounts: [],
    actionCount: 0
  }
}

export function useUserStore() {

  const recentUsers = computed(() => {
    const ids = activityOrder.value.slice(-MAX_RECENT)
    return ids.map(id => usersMap.get(id)).filter(Boolean)
  })

  const allUsers = computed(() => Array.from(usersMap.values()))

  function addUser(regData) {
    const user = createUserRecord(regData)
    usersMap.set(user.id, user)
    touchUser(user.id, ['username', 'role', 'status'])
    return user
  }

  function updateTokens(userId, accessToken, refreshToken) {
    const user = usersMap.get(userId)
    if (!user) return
    user.accessToken = accessToken
    user.refreshToken = refreshToken
  }

  function addAccount(userId, account) {
    const user = usersMap.get(userId)
    if (!user) return
    const exists = user.accounts.find(a => a.id === account.id)
    if (!exists) {
      user.accounts.push(account)
      touchUser(userId, ['accounts'])
    }
  }

  function updateAccountBalance(userId, accountId, newBalance) {
    const user = usersMap.get(userId)
    if (!user) return
    const acc = user.accounts.find(a => a.id === accountId)
    if (acc) {
      acc.balance = newBalance
      touchUser(userId, ['balance'])
    }
  }

  function updateAccountStatus(userId, accountId, newStatus) {
    const user = usersMap.get(userId)
    if (!user) return
    const acc = user.accounts.find(a => a.id === accountId)
    if (acc) {
      acc.status = newStatus
      touchUser(userId, ['status'])
    }
  }

  function touchUser(userId, fields = []) {
    const user = usersMap.get(userId)
    if (!user) return
    user.actionCount++

    // Обновляем порядок активности
    const idx = activityOrder.value.indexOf(userId)
    if (idx !== -1) activityOrder.value.splice(idx, 1)
    activityOrder.value.push(userId)

    // Подсветка изменённых полей
    changedFields.set(userId, new Set(fields))
    setTimeout(() => {
      changedFields.delete(userId)
    }, 2500)
  }

  function getUser(userId) {
    return usersMap.get(userId)
  }

  function getUserChangedFields(userId) {
    return changedFields.get(userId) || new Set()
  }

  return {
    recentUsers,
    allUsers,
    addUser,
    updateTokens,
    addAccount,
    updateAccountBalance,
    updateAccountStatus,
    touchUser,
    getUser,
    getUserChangedFields
  }
}
