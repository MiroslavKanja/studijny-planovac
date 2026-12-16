import { watch } from 'vue'

export function loadFromStorage(key, createDefault) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : createDefault()
}

export function saveOnChange(key, source) {
  watch(source, (value) => localStorage.setItem(key, JSON.stringify(value)), { deep: true })
}
