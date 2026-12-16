<script setup>
import { ref, computed } from 'vue'
import { useSubjectsStore } from '../stores/subjects'
import { useDeadlinesStore } from '../stores/deadlines'
import DeadlineItem from '../components/DeadlineItem.vue'
import DeadlineForm from '../components/DeadlineForm.vue'
import GradeBadge from '../components/GradeBadge.vue'
import SubjectForm from '../components/SubjectForm.vue'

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

const showSubjectForm = ref(false)
const showDeadlineForm = ref(false)

function saveSubject(data) {
  subjectsStore.updateSubject(subject.value.id, data)
  showSubjectForm.value = false
}

function saveDeadline(data) {
  deadlinesStore.addDeadline(data)
  showDeadlineForm.value = false
}
</script>

<template>
  <RouterLink :to="{ name: 'subjects' }" class="back-link">← Späť na predmety</RouterLink>

  <template v-if="subject">
    <div class="page-header">
      <h1>{{ subject.name }}</h1>
      <button v-if="!showSubjectForm" class="btn btn-outline" @click="showSubjectForm = true">
        Upraviť predmet
      </button>
    </div>

    <SubjectForm
      v-if="showSubjectForm"
      :subject="subject"
      @save="saveSubject"
      @cancel="showSubjectForm = false"
    />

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

    <div class="page-header deadlines-header">
      <h2>Termíny</h2>
      <button v-if="!showDeadlineForm" class="btn" @click="showDeadlineForm = true">
        + Pridať termín
      </button>
    </div>

    <DeadlineForm
      v-if="showDeadlineForm"
      :subjects="subjectsStore.subjects"
      :default-subject-id="subject.id"
      @save="saveDeadline"
      @cancel="showDeadlineForm = false"
    />

    <p v-if="deadlines.length === 0" class="card muted">Tento predmet nemá žiadne termíny.</p>

    <div v-else class="list">
      <DeadlineItem
        v-for="deadline in deadlines"
        :key="deadline.id"
        :deadline="deadline"
        @toggle="deadlinesStore.toggleDeadline"
        @delete="deadlinesStore.removeDeadline"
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

.deadlines-header {
  margin-top: 1.5rem;
}

.deadlines-header h2 {
  margin: 0;
}
</style>
