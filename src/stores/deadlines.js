import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { createSampleDeadlines } from '../data/sampleData'
import { daysFromToday } from '../utils/dates'
import { loadFromStorage, saveOnChange } from '../utils/storage'

const STORAGE_KEY = 'studijny-planovac-terminy'

export const useDeadlinesStore = defineStore('deadlines', () => {
  const deadlines = ref(loadFromStorage(STORAGE_KEY, createSampleDeadlines))

  const sortedDeadlines = computed(() =>
    [...deadlines.value].sort((a, b) => a.date.localeCompare(b.date)),
  )

  const upcomingDeadlines = computed(() => {
    const today = daysFromToday(0)
    return sortedDeadlines.value.filter((deadline) => !deadline.done && deadline.date >= today)
  })

  const overdueDeadlines = computed(() => {
    const today = daysFromToday(0)
    return sortedDeadlines.value.filter((deadline) => !deadline.done && deadline.date < today)
  })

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

  saveOnChange(STORAGE_KEY, deadlines)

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
