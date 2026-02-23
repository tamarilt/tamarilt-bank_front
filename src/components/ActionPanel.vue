<template>
  <aside class="action-panel">
    <div class="action-panel__header">
      <h2 class="action-panel__title">Действия</h2>
      <span v-if="selectedUser" class="action-panel__user">
        от: <strong>{{ selectedUser.username }}</strong>
      </span>
    </div>

    <div class="action-panel__body">
      <!-- РЕГИСТРАЦИЯ -->
      <ActionSection title="Регистрация" icon="👤">
        <div class="form-row">
          <input v-model="regForm.username" placeholder="Имя пользователя" class="input" />
          <input v-model="regForm.password" type="password" placeholder="Пароль" class="input" />
        </div>
        <div class="btn-row">
          <button class="btn btn--green" @click="doRegister(false)" :disabled="loading">
            Зарегистрировать
          </button>
          <button class="btn btn--blue" @click="doRegister(true)" :disabled="loading">
            🎲 Рандом
          </button>
        </div>
      </ActionSection>

      <!-- СОЗДАНИЕ СЧЁТА -->
      <ActionSection title="Создать счёт" icon="💳" :disabled="!hasActiveUser">
        <div class="form-row">
          <select v-model="accForm.currency" class="input">
            <option value="RUB">RUB</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
          <select v-model="accForm.accountType" class="input">
            <option value="CHECKING">Текущий</option>
            <option value="SAVINGS">Сберегательный</option>
          </select>
        </div>
        <div class="btn-row">
          <button class="btn btn--green" @click="doCreateAccount(false)" :disabled="loading || !hasActiveUser">
            Создать
          </button>
          <button class="btn btn--blue" @click="doCreateAccount(true)" :disabled="loading || !hasActiveUser">
            🎲 Рандом
          </button>
        </div>
      </ActionSection>

      <!-- ПЕРЕВОД -->
      <ActionSection title="Перевод" icon="💸" :disabled="!canTransfer">
        <div class="form-row">
          <select v-model="transferForm.fromAccountId" class="input">
            <option value="" disabled>Со счёта...</option>
            <option v-for="acc in fromAccounts" :key="acc.id" :value="acc.id">
              {{ acc.accountNumber?.slice(-4) }} · {{ formatBalance(acc.balance) }} {{ acc.currency }}
            </option>
          </select>
        </div>
        <div class="form-row">
          <select v-model="transferForm.toAccountId" class="input">
            <option value="" disabled>На счёт...</option>
            <option v-for="acc in allAccounts" :key="acc.id" :value="acc.id">
              {{ acc.ownerName?.slice(0, 8) }} · {{ acc.accountNumber?.slice(-4) }} · {{ acc.currency }}
            </option>
          </select>
        </div>
        <div class="form-row">
          <input v-model="transferForm.amount" type="number" step="0.01" min="0.01" placeholder="Сумма" class="input" />
          <input v-model="transferForm.description" placeholder="Описание" class="input" />
        </div>
        <div class="btn-row">
          <button class="btn btn--green" @click="doTransfer(false)" :disabled="loading || !canTransfer">
            Перевести
          </button>
          <button class="btn btn--blue" @click="doTransfer(true)" :disabled="loading || !canTransfer">
            🎲 Рандом
          </button>
        </div>
      </ActionSection>

      <!-- ИЗМЕНИТЬ СТАТУС СЧЁТА -->
      <ActionSection title="Статус счёта" icon="🔒" :disabled="!hasAccounts">
        <div class="form-row">
          <select v-model="statusForm.accountId" class="input">
            <option value="" disabled>Счёт...</option>
            <option v-for="acc in myAccounts" :key="acc.id" :value="acc.id">
              {{ acc.accountNumber?.slice(-4) }} · {{ acc.status }}
            </option>
          </select>
          <select v-model="statusForm.status" class="input">
            <option value="ACTIVE">ACTIVE</option>
            <option value="FROZEN">FROZEN</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>
        <div class="btn-row">
          <button class="btn btn--yellow" @click="doUpdateStatus" :disabled="loading || !statusForm.accountId">
            Изменить
          </button>
        </div>
      </ActionSection>
    </div>

    <!-- Лог последнего ответа -->
    <div v-if="lastResult" class="action-panel__log" :class="lastResult.ok ? 'log--ok' : 'log--err'">
      <span class="log-status">{{ lastResult.ok ? '✓' : '✗' }} {{ lastResult.status }}</span>
      <span class="log-msg">{{ lastResult.message }}</span>
    </div>
  </aside>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import ActionSection from './ActionSection.vue'
import { useApi } from '../composables/useApi'
import { useUserStore } from '../composables/useUserStore'
import {
  generateUsername, generatePassword,
  generateCurrency, generateAccountType,
  generateTransferAmount, generateDescription
} from '../utils/random'

const props = defineProps({
  selectedUser: { type: Object, default: null }
})

const emit = defineEmits(['action-done'])

const api = useApi()
const store = useUserStore()
const loading = ref(false)
const lastResult = ref(null)

// ── Forms ──
const regForm = reactive({ username: '', password: '' })
const accForm = reactive({ currency: 'RUB', accountType: 'CHECKING' })
const transferForm = reactive({ fromAccountId: '', toAccountId: '', amount: '', description: '' })
const statusForm = reactive({ accountId: '', status: 'FROZEN' })

// ── Computed ──
const hasActiveUser = computed(() => !!props.selectedUser?.accessToken)
const myAccounts = computed(() => props.selectedUser?.accounts || [])
const hasAccounts = computed(() => myAccounts.value.length > 0)
const fromAccounts = computed(() => myAccounts.value.filter(a => a.status === 'ACTIVE'))

const allAccounts = computed(() => {
  const all = []
  for (const user of store.allUsers.value) {
    for (const acc of user.accounts) {
      all.push({ ...acc, ownerName: user.username })
    }
  }
  return all
})

const canTransfer = computed(() => {
  return hasActiveUser.value && fromAccounts.value.length > 0 && allAccounts.value.length >= 2
})

// ── Actions ──
async function doRegister(random) {
  const username = random ? generateUsername() : regForm.username
  const password = random ? generatePassword() : regForm.password

  if (!username || !password) {
    lastResult.value = { ok: false, status: 0, message: 'Заполните имя и пароль' }
    return
  }

  loading.value = true
  const res = await api.register(username, password)
  loading.value = false

  if (res.ok) {
    const user = store.addUser(res.data)
    lastResult.value = { ok: true, status: res.status, message: `${user.username} зарегистрирован` }
    emit('action-done', { type: 'register', user })
    regForm.username = ''
    regForm.password = ''
  } else {
    lastResult.value = { ok: false, status: res.status, message: res.error }
  }
}

async function doCreateAccount(random) {
  const user = props.selectedUser
  if (!user?.accessToken) return

  const currency = random ? generateCurrency() : accForm.currency
  const accountType = random ? generateAccountType() : accForm.accountType

  loading.value = true
  const res = await api.createAccount(user.id, currency, accountType, user.accessToken)
  loading.value = false

  if (res.ok) {
    store.addAccount(user.id, res.data)
    lastResult.value = { ok: true, status: res.status, message: `Счёт ${res.data.accountNumber?.slice(-4)} создан` }
    emit('action-done', { type: 'create-account', user })
  } else {
    lastResult.value = { ok: false, status: res.status, message: res.error }
  }
}

async function doTransfer(random) {
  const user = props.selectedUser
  if (!user?.accessToken) return

  let fromId = transferForm.fromAccountId
  let toId = transferForm.toAccountId
  let amount = transferForm.amount
  let desc = transferForm.description

  if (random) {
    const myActive = fromAccounts.value
    const others = allAccounts.value.filter(a => a.id !== fromId && a.status === 'ACTIVE')
    if (myActive.length === 0 || others.length === 0) return
    fromId = myActive[Math.floor(Math.random() * myActive.length)].id
    toId = others[Math.floor(Math.random() * others.length)].id
    amount = generateTransferAmount()
    desc = generateDescription()
  }

  if (!fromId || !toId || !amount) {
    lastResult.value = { ok: false, status: 0, message: 'Заполните все поля перевода' }
    return
  }

  loading.value = true
  const res = await api.transfer(fromId, toId, Number(amount), desc, user.accessToken)
  loading.value = false

  if (res.ok) {
    // Обновим балансы
    await refreshBalances(user)
    lastResult.value = { ok: true, status: res.status, message: `Перевод ${amount} ₽ выполнен` }
    emit('action-done', { type: 'transfer', user })
    transferForm.amount = ''
    transferForm.description = ''
  } else {
    lastResult.value = { ok: false, status: res.status, message: res.error }
  }
}

async function doUpdateStatus() {
  const user = props.selectedUser
  if (!user?.accessToken || !statusForm.accountId) return

  loading.value = true
  const res = await api.updateAccountStatus(statusForm.accountId, statusForm.status, user.accessToken)
  loading.value = false

  if (res.ok) {
    store.updateAccountStatus(user.id, statusForm.accountId, statusForm.status)
    lastResult.value = { ok: true, status: res.status, message: `Статус → ${statusForm.status}` }
    emit('action-done', { type: 'update-status', user })
  } else {
    lastResult.value = { ok: false, status: res.status, message: res.error }
  }
}

async function refreshBalances(user) {
  if (!user?.accessToken) return
  const res = await api.getAccountsByUser(user.id, user.accessToken)
  if (res.ok && Array.isArray(res.data)) {
    for (const acc of res.data) {
      store.updateAccountBalance(user.id, acc.id, acc.balance)
    }
  }
}

function formatBalance(val) {
  return Number(val || 0).toLocaleString('ru-RU', { minimumFractionDigits: 2 })
}

// Автовыбор первого счёта при смене пользователя
watch(() => props.selectedUser, (u) => {
  if (u && u.accounts.length > 0) {
    transferForm.fromAccountId = u.accounts[0].id
    statusForm.accountId = u.accounts[0].id
  } else {
    transferForm.fromAccountId = ''
    statusForm.accountId = ''
  }
}, { immediate: true })
</script>

<style scoped>
.action-panel {
  width: 280px;
  flex-shrink: 0;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  background: var(--bg-secondary);
  overflow: hidden;
}

.action-panel__header {
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.action-panel__title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.action-panel__user {
  font-size: 10px;
  color: var(--text-muted);
  margin-top: 2px;
  display: block;
}

.action-panel__user strong {
  color: var(--accent-blue);
}

.action-panel__body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 10px;
}

.action-panel__body::-webkit-scrollbar { width: 4px; }
.action-panel__body::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 2px; }

.form-row {
  display: flex;
  gap: 6px;
  margin-bottom: 6px;
}

.input {
  flex: 1;
  background: var(--bg-primary);
  border: 1px solid var(--border);
  color: var(--text-primary);
  padding: 6px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-family: var(--font-sans);
  outline: none;
  min-width: 0;
  transition: border-color 0.2s;
}

.input:focus {
  border-color: var(--accent-blue);
}

.input::placeholder {
  color: var(--text-muted);
}

select.input {
  cursor: pointer;
}

.btn-row {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}

.btn {
  flex: 1;
  padding: 6px 10px;
  border: none;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-sans);
  transition: opacity 0.2s, transform 0.1s;
}

.btn:hover { opacity: 0.85; }
.btn:active { transform: scale(0.97); }
.btn:disabled { opacity: 0.4; cursor: not-allowed; }

.btn--green { background: var(--accent-green); color: #fff; }
.btn--blue { background: var(--accent-blue); color: #fff; }
.btn--yellow { background: var(--accent-yellow); color: #fff; }

.action-panel__log {
  padding: 8px 14px;
  border-top: 1px solid var(--border);
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.log--ok { color: var(--accent-green); }
.log--err { color: var(--accent-red); }

.log-status {
  font-weight: 700;
  font-family: var(--font-mono);
}

.log-msg {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
