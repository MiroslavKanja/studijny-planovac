import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { createSampleSubjects } from '../data/sampleData'
import { enrolledCredits, earnedCredits, weightedAverage } from '../utils/grades'
import { loadFromStorage, saveOnChange } from '../utils/storage'
import { useDeadlinesStore } from './deadlines'

const STORAGE_KEY = 'studijny-planovac-predmety'

export const useSubjectsStore = defineStore('subjects', () => {
  const subjects = ref(loadFromStorage(STORAGE_KEY, createSampleSubjects))

  const totalCredits = computed(() => enrolledCredits(subjects.value))
  const gainedCredits = computed(() => earnedCredits(subjects.value))
  const average = computed(() => weightedAverage(subjects.value))

  const subjectsById = computed(
    () => new Map(subjects.value.map((subject) => [subject.id, subject])),
  )

  function getSubject(id) {
    return subjectsById.value.get(Number(id))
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

  saveOnChange(STORAGE_KEY, subjects)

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
