import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { createSampleSubjects } from '../data/sampleData'
import { enrolledCredits, earnedCredits, weightedAverage } from '../utils/grades'
import { useDeadlinesStore } from './deadlines'

const STORAGE_KEY = 'studijny-planovac-predmety'

function loadSubjects() {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : createSampleSubjects()
}

export const useSubjectsStore = defineStore('subjects', () => {
  const subjects = ref(loadSubjects())

  const totalCredits = computed(() => enrolledCredits(subjects.value))
  const gainedCredits = computed(() => earnedCredits(subjects.value))
  const average = computed(() => weightedAverage(subjects.value))

  function getSubject(id) {
    return subjects.value.find((subject) => subject.id === Number(id))
  }

  function subjectName(id) {
    return getSubject(id)?.name ?? 'Neznámy predmet'
  }

  function addSubject(subject) {
    subjects.value.push({ grade: null, ...subject, id: Date.now() })
  }

  function updateSubject(id, changes) {
    const subject = getSubject(id)
    if (subject) {
      Object.assign(subject, changes)
    }
  }

  function setGrade(id, grade) {
    updateSubject(id, { grade })
  }

  function removeSubject(id) {
    subjects.value = subjects.value.filter((subject) => subject.id !== id)
    useDeadlinesStore().removeDeadlinesOfSubject(id)
  }

  function resetSubjects() {
    subjects.value = createSampleSubjects()
  }

  watch(
    subjects,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  )

  return {
    subjects,
    totalCredits,
    gainedCredits,
    average,
    getSubject,
    subjectName,
    addSubject,
    updateSubject,
    setGrade,
    removeSubject,
    resetSubjects,
  }
})
