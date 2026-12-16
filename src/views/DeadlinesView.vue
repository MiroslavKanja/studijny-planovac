<script setup>
import { ref, computed } from 'vue'
import { useSubjectsStore } from '../stores/subjects'
import { useDeadlinesStore } from '../stores/deadlines'
import DeadlineItem from '../components/DeadlineItem.vue'
import DeadlineForm from '../components/DeadlineForm.vue'
import FilterBar from '../components/FilterBar.vue'

const subjectsStore = useSubjectsStore()
const deadlinesStore = useDeadlinesStore()

const showForm = ref(false)
const filter = ref({ subject: 'all', status: 'all' })

const filteredDeadlines = computed(() =>
  deadlinesStore.sortedDeadlines.filter((deadline) => {
    const subjectMatches =
      filter.value.subject === 'all' || deadline.subjectId === Number(filter.value.subject)
    const statusMatches =
      filter.value.status === 'all' || (filter.value.status === 'done') === deadline.done
    return subjectMatches && statusMatches
  }),
)

function saveDeadline(data) {
  deadlinesStore.addDeadline(data)
  showForm.value = false
}

function deleteDeadline(deadline) {
  if (confirm(`Naozaj chceš zmazať termín ${deadline.title}?`)) {
    deadlinesStore.removeDeadline(deadline.id)
  }
}
</script>

<template>
  <div class="page-header">
    <h1>Termíny</h1>
    <button v-if="!showForm" class="btn" @click="showForm = true">+ Pridať termín</button>
  </div>

  <DeadlineForm
    v-if="showForm"
    :subjects="subjectsStore.subjects"
    @save="saveDeadline"
    @cancel="showForm = false"
  />

  <FilterBar v-model="filter" :subjects="subjectsStore.subjects" />

  <p v-if="filteredDeadlines.length === 0" class="card muted">
    Žiadne termíny nezodpovedajú filtru.
  </p>

  <div v-else class="list">
    <DeadlineItem
      v-for="deadline in filteredDeadlines"
      :key="deadline.id"
      :deadline="deadline"
      :subject-name="subjectsStore.subjectName(deadline.subjectId)"
      @toggle="deadlinesStore.toggleDeadline"
      @delete="deleteDeadline"
    />
  </div>
</template>
