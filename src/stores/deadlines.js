import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { createSampleDeadlines } from '../data/sampleData'
import { daysFromToday } from '../utils/dates'

const STORAGE_KEY = 'studijny-planovac-terminy'

function loadDeadlines() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : createSampleDeadlines()
}

export const useDeadlinesStore = defineStore('deadlines', () => {
  const deadlines = ref(loadDeadlines())

  const sortedDeadlines = computed(() =>
    [...deadlines.value].sort((a, b) => a.date.localeCompare(b.date)),
  )

  const upcomingDeadlines = computed(() =>
    sortedDeadlines.value.filter((deadline) => !deadline.done && deadline.date >= daysFromToday(0)),
  )

  const overdueDeadlines = computed(() =>
    sortedDeadlines.value.filter((deadline) => !deadline.done && deadline.date < daysFromToday(0)),
  )

  function deadlinesOfSubject(subjectId) {
    return sortedDeadlines.value.filter((deadline) => deadline.subjectId === Number(subjectId))
  }

  function addDeadline(deadline) {
    deadlines.value.push({ ...deadline, id: Date.now(), done: false })
  }

  function toggleDeadline(id) {
    const deadline = deadlines.value.find((item) => item.id === id)
    if (deadline) {
      deadline.done = !deadline.done
    }
  }

  function removeDeadline(id) {
    deadlines.value = deadlines.value.filter((deadline) => deadline.id !== id)
  }

  function removeDeadlinesOfSubject(subjectId) {
    deadlines.value = deadlines.value.filter((deadline) => deadline.subjectId !== subjectId)
  }

  function resetDeadlines() {
    deadlines.value = createSampleDeadlines()
  }

  watch(
    deadlines,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  )

  return {
    deadlines,
    sortedDeadlines,
    upcomingDeadlines,
    overdueDeadlines,
    deadlinesOfSubject,
    addDeadline,
    toggleDeadline,
    removeDeadline,
    removeDeadlinesOfSubject,
    resetDeadlines,
  }
})
