<script setup>
import { computed } from 'vue'
import { useSubjectsStore } from '../stores/subjects'
import { GRADES, GRADE_VALUES, formatAverage } from '../utils/grades'
import GradeBadge from '../components/GradeBadge.vue'
import StatCard from '../components/StatCard.vue'

const subjectsStore = useSubjectsStore()

const gradedCount = computed(
  () => subjectsStore.subjects.filter((subject) => subject.grade !== null).length,
)

function changeGrade(subjectId, value) {
  subjectsStore.setGrade(subjectId, value === '' ? null : value)
}
</script>

<template>
  <h1>Známky</h1>

  <div class="grid stats">
    <StatCard
      title="Vážený študijný priemer"
      :value="formatAverage(subjectsStore.average)"
      note="počítaný podľa kreditov"
    />
    <StatCard
      title="Získané kredity"
      :value="`${subjectsStore.gainedCredits} / ${subjectsStore.totalCredits}`"
      note="kredity za FX sa nezarátavajú"
    />
    <StatCard
      title="Ohodnotené predmety"
      :value="`${gradedCount} / ${subjectsStore.subjects.length}`"
    />
  </div>

  <p v-if="subjectsStore.subjects.length === 0" class="card muted">
    Zatiaľ nemáš žiadne predmety.
  </p>

  <div v-else class="card table-wrapper">
    <table>
      <thead>
        <tr>
          <th>Predmet</th>
          <th>Kredity</th>
          <th>Známka</th>
          <th>Zmeniť známku</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="subject in subjectsStore.subjects" :key="subject.id">
          <td>
            <RouterLink :to="{ name: 'subject-detail', params: { id: subject.id } }">
              {{ subject.name }}
            </RouterLink>
          </td>
          <td>{{ subject.credits }}</td>
          <td><GradeBadge :grade="subject.grade" /></td>
          <td>
            <select
              :value="subject.grade ?? ''"
              :aria-label="`Známka – ${subject.name}`"
              @change="changeGrade(subject.id, $event.target.value)"
            >
              <option value="">Zatiaľ nehodnotené</option>
              <option v-for="grade in GRADES" :key="grade" :value="grade">{{ grade }}</option>
            </select>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="muted scale">
    Hodnoty známok:
    <span v-for="grade in GRADES" :key="grade">
      {{ grade }} = {{ GRADE_VALUES[grade].toFixed(1).replace('.', ',') }}
    </span>
  </p>
</template>

<style scoped>
.stats {
  margin-bottom: 1.5rem;
}

.table-wrapper {
  overflow-x: auto;
  padding: 0;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  text-align: left;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--color-border);
}

th {
  font-size: 0.85rem;
  color: var(--color-muted);
  background: var(--color-bg);
}

tbody tr:last-child td {
  border-bottom: none;
}

td a {
  color: var(--color-text);
  font-weight: 600;
  text-decoration: none;
}

td a:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

td select {
  max-width: 200px;
}

.scale span {
  margin-left: 0.6rem;
}
</style>
