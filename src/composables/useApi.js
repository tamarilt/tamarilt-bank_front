import { ref } from 'vue'

/**
 * Composable для работы с API через api-gateway.
 * Все запросы идут через /api/ (проксируется nginx → gateway-svc:8080).
 */
export function useApi() {
  const loading = ref(false)
  const error = ref(null)

  const BASE = '/api/v1'

  async function request(method, url, body = null, token = null) {
    loading.value = true
    error.value = null

    const headers = { 'Content-Type': 'application/json' }
    if (token) headers['Authorization'] = `Bearer ${token}`

    try {
      const res = await fetch(`${BASE}${url}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : null
      })

      const text = await res.text()
      let data = null
      try { data = JSON.parse(text) } catch { data = text }

      if (!res.ok) {
        const msg = data?.message || data?.error || `HTTP ${res.status}`
        error.value = msg
        return { ok: false, status: res.status, error: msg, data }
      }

      return { ok: true, status: res.status, data }
    } catch (e) {
      error.value = e.message
      return { ok: false, status: 0, error: e.message, data: null }
    } finally {
      loading.value = false
    }
  }

  // ── User Service ──

  async function register(username, password) {
    return request('POST', '/users/register', { username, password })
  }

  async function login(username, password) {
    return request('POST', '/users/login', { username, password })
  }

  // ── Account Service ──

  async function createAccount(userId, currency, accountType, token) {
    return request('POST', '/accounts', { userId, currency, accountType }, token)
  }

  async function getAccountsByUser(userId, token) {
    return request('GET', `/accounts/user/${userId}`, null, token)
  }

  async function getBalance(accountId, token) {
    return request('GET', `/accounts/${accountId}/balance`, null, token)
  }

  async function updateAccountStatus(accountId, status, token) {
    return request('PUT', `/accounts/${accountId}/status`, { status }, token)
  }

  // ── Transaction Service ──

  async function transfer(fromAccountId, toAccountId, amount, description, token) {
    return request('POST', '/transactions/transfer', {
      fromAccountId,
      toAccountId,
      amount,
      description
    }, token)
  }

  async function getTransactionsByAccount(accountId, token, page = 0, size = 20) {
    return request('GET', `/transactions/account/${accountId}?page=${page}&size=${size}`, null, token)
  }

  return {
    loading,
    error,
    register,
    login,
    createAccount,
    getAccountsByUser,
    getBalance,
    updateAccountStatus,
    transfer,
    getTransactionsByAccount
  }
}
