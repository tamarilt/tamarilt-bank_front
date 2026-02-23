/**
 * Генератор случайных данных для демонстрации.
 */

const FIRST_NAMES = [
  'Алексей', 'Мария', 'Дмитрий', 'Анна', 'Сергей',
  'Елена', 'Иван', 'Ольга', 'Артём', 'Наталья',
  'Павел', 'Виктория', 'Максим', 'Екатерина', 'Андрей',
  'Татьяна', 'Никита', 'Юлия', 'Кирилл', 'Ксения'
]

const LAST_PARTS = [
  'ов', 'ева', 'ин', 'ина', 'ский', 'ская',
  'ко', 'чук', 'ёв', 'ёва', 'ых', 'их'
]

const BASES = [
  'wolf', 'bear', 'fox', 'hawk', 'lion',
  'tiger', 'eagle', 'shark', 'viper', 'cobra',
  'storm', 'blaze', 'frost', 'shadow', 'cyber',
  'neo', 'pixel', 'byte', 'code', 'data'
]

const CURRENCIES = ['RUB', 'USD', 'EUR']
const ACCOUNT_TYPES = ['CHECKING', 'SAVINGS']

const TRANSFER_DESCRIPTIONS = [
  'За кофе', 'Аренда', 'Зарплата', 'Подарок',
  'Возврат долга', 'За обед', 'Подписка', 'Такси',
  'Перевод', 'Покупка', 'Коммуналка', 'Спорт'
]

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function generateUsername() {
  const base = random(BASES)
  const num = randomInt(10, 999)
  return `${base}${num}`
}

export function generatePassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let pass = ''
  for (let i = 0; i < 10; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return pass
}

export function generateCurrency() {
  return random(CURRENCIES)
}

export function generateAccountType() {
  return random(ACCOUNT_TYPES)
}

export function generateTransferAmount() {
  return (randomInt(100, 50000) / 100).toFixed(2)
}

export function generateDescription() {
  return random(TRANSFER_DESCRIPTIONS)
}

export function generateDisplayName() {
  return random(FIRST_NAMES)
}
