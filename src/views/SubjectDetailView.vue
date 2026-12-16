<script setup>
import { computed } from 'vue'
import { useSubjectsStore } from '../stores/subjects'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const subjectsStore = useSubjectsStore()

const subject = computed(() => subjectsStore.getSubject(props.id))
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
        <dd>{{ subject.grade ?? 'Zatiaľ nehodnotené' }}</dd>
      </dl>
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
