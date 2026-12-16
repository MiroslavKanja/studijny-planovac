<script setup>
import { ref } from 'vue'
import { useSubjectsStore } from '../stores/subjects'
import SubjectCard from '../components/SubjectCard.vue'
import SubjectForm from '../components/SubjectForm.vue'

const subjectsStore = useSubjectsStore()

const showForm = ref(false)
const editedSubject = ref(null)

function openNewForm() {
  editedSubject.value = null
  showForm.value = true
}

function openEditForm(subject) {
  editedSubject.value = subject
  showForm.value = true
}

function closeForm() {
  showForm.value = false
  editedSubject.value = null
}

function saveSubject(data) {
  if (editedSubject.value) {
    subjectsStore.updateSubject(editedSubject.value.id, data)
  } else {
    subjectsStore.addSubject(data)
  }
  closeForm()
}

function deleteSubject(subject) {
  if (confirm(`Naozaj chceš zmazať predmet ${subject.name} aj s jeho termínmi?`)) {
    subjectsStore.removeSubject(subject.id)
  }
}
</script>

<template>
  <div class="page-header">
    <h1>Predmety</h1>
    <button v-if="!showForm" class="btn" @click="openNewForm">+ Pridať predmet</button>
  </div>

  <SubjectForm
    v-if="showForm"
    :key="editedSubject?.id ?? 'novy'"
    :subject="editedSubject"
    @save="saveSubject"
    @cancel="closeForm"
  />

  <p v-if="subjectsStore.subjects.length === 0" class="card muted">
    Zatiaľ nemáš žiadne predmety.
  </p>

  <div v-else class="grid">
    <SubjectCard
      v-for="subject in subjectsStore.subjects"
      :key="subject.id"
      :subject="subject"
      @edit="openEditForm"
      @delete="deleteSubject"
    />
  </div>
</template>
