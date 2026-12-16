<script setup>
import { computed } from 'vue'
import { useSubjectsStore } from '../stores/subjects'
import { useDeadlinesStore } from '../stores/deadlines'
import { formatAverage } from '../utils/grades'
import StatCard from '../components/StatCard.vue'
import DeadlineItem from '../components/DeadlineItem.vue'

const subjectsStore = useSubjectsStore()
const deadlinesStore = useDeadlinesStore()

const nextDeadlines = computed(() => deadlinesStore.upcomingDeadlines.slice(0, 5))
const openCount = computed(
  () => deadlinesStore.upcomingDeadlines.length + deadlinesStore.overdueDeadlines.length,
)

function resetData() {
  if (confirm('Naozaj chceš vymazať svoje údaje a obnoviť ukážkové predmety a termíny?')) {
    subjectsStore.resetSubjects()
    deadlinesStore.resetDeadlines()
  }
}
</script>

<template>
  <div class="page-header">
    <h1>Prehľad</h1>
    <button class="btn btn-outline" @click="resetData">Obnoviť ukážkové dáta</button>
  </div>

  <div class="grid stats">
    <StatCard title="Predmety" :value="subjectsStore.subjects.length" note="zapísané v semestri" />
    <StatCard
      title="Kredity"
      :value="`${subjectsStore.gainedCredits} / ${subjectsStore.totalCredits}`"
      note="získané / zapísané"
    />
    <StatCard
      title="Vážený priemer"
      :value="formatAverage(subjectsStore.average)"
      note="z ohodnotených predmetov"
    />
    <StatCard title="Nesplnené termíny" :value="openCount" note="vrátane zmeškaných" />
  </div>

  <div v-if="deadlinesStore.overdueDeadlines.length > 0" class="card warning">
    Máš <strong>{{ deadlinesStore.overdueDeadlines.length }}</strong> zmeškaný termín(y).
    <RouterLink :to="{ name: 'deadlines' }">Pozrieť termíny</RouterLink>
  </div>

  <div class="section-header">
    <h2>Najbližšie termíny</h2>
    <RouterLink :to="{ name: 'deadlines' }">Všetky termíny →</RouterLink>
  </div>

  <p v-if="nextDeadlines.length === 0" class="card muted">
    Nemáš žiadne nadchádzajúce termíny.
  </p>

  <div v-else class="list">
    <DeadlineItem
      v-for="deadline in nextDeadlines"
      :key="deadline.id"
      :deadline="deadline"
      :subject-name="subjectsStore.subjectName(deadline.subjectId)"
      @toggle="deadlinesStore.toggleDeadline"
      @delete="deadlinesStore.removeDeadline"
    />
  </div>
</template>

<style scoped>
.stats {
  margin-bottom: 1rem;
}

.warning {
  border-left: 4px solid var(--color-danger);
  margin-bottom: 1rem;
}

.warning a,
.section-header a {
  color: var(--color-primary);
  margin-left: 0.5rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
</style>
