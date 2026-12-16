<script setup>
import GradeBadge from './GradeBadge.vue'

defineProps({
  subject: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <article class="card subject-card">
    <div class="subject-top">
      <span class="code">{{ subject.code }}</span>
      <span class="muted">{{ subject.credits }} kr.</span>
    </div>

    <h3>
      <RouterLink :to="{ name: 'subject-detail', params: { id: subject.id } }">
        {{ subject.name }}
      </RouterLink>
    </h3>

    <p class="muted">{{ subject.teacher || 'Vyučujúci nezadaný' }}</p>
    <p>Známka: <GradeBadge :grade="subject.grade" /></p>

    <div class="actions">
      <button class="btn btn-small btn-outline" @click="emit('edit', subject)">Upraviť</button>
      <button class="btn btn-small btn-danger" @click="emit('delete', subject)">Zmazať</button>
    </div>
  </article>
</template>

<style scoped>
.subject-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.subject-card p {
  margin: 0;
}

.subject-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.code {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 700;
  font-size: 0.8rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
}

h3 {
  margin: 0;
  font-size: 1.1rem;
}

h3 a {
  color: var(--color-text);
  text-decoration: none;
}

h3 a:hover {
  color: var(--color-primary);
  text-decoration: underline;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
}
</style>
