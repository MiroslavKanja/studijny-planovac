<script setup>
import { computed } from 'vue'
import { useSubjectsStore } from '../stores/subjects'
import { useDeadlinesStore } from '../stores/deadlines'
import DeadlineItem from '../components/DeadlineItem.vue'
import GradeBadge from '../components/GradeBadge.vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const subjectsStore = useSubjectsStore()
const deadlinesStore = useDeadlinesStore()

const subject = computed(() => subjectsStore.getSubject(props.id))
const deadlines = computed(() => deadlinesStore.deadlinesOfSubject(props.id))

function deleteDeadline(deadline) {
  if (confirm(`Naozaj chceš zmazať termín ${deadline.title}?`)) {
    deadlinesStore.removeDeadline(deadline.id)
  }
}
</script>

<template>
  <RouterLink :to="{ name: 'subjects' }" class="back-link">← Späť na predmety</RouterLink>

  <template v-if="subject">
    <h1>{{ subject.name }}</h1>

    <div class="card">
      <dl class="details">
        <dt>Skratka</dt>
        <dd>{{ subject.code }}</dd>
        <dt>Kredity</dt>
        <dd>{{ subject.credits }}</dd>
        <dt>Vyučujúci</dt>
        <dd>{{ subject.teacher || '–' }}</dd>
        <dt>Známka</dt>
        <dd><GradeBadge :grade="subject.grade" /></dd>
      </dl>
    </div>

    <h2>Termíny</h2>

    <p v-if="deadlines.length === 0" class="card muted">Tento predmet nemá žiadne termíny.</p>

    <div v-else class="list">
      <DeadlineItem
        v-for="deadline in deadlines"
        :key="deadline.id"
        :deadline="deadline"
        @toggle="deadlinesStore.toggleDeadline"
        @delete="deleteDeadline"
      />
    </div>
  </template>

  <div v-else class="card">
    <h1>Predmet sa nenašiel</h1>
    <p class="muted">Predmet s ID {{ id }} neexistuje alebo bol zmazaný.</p>
  </div>
</template>

<style scoped>
.details {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.5rem 1.5rem;
  margin: 0;
}

.details dt {
  font-weight: 600;
  color: var(--color-muted);
}

.details dd {
  margin: 0;
}
</style>
