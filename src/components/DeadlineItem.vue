<script setup>
import { computed } from 'vue'
import { daysFromToday, formatDate } from '../utils/dates'

const props = defineProps({
  deadline: {
    type: Object,
    required: true,
  },
  subjectName: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['toggle', 'delete'])

const isOverdue = computed(() => !props.deadline.done && props.deadline.date < daysFromToday(0))

function confirmDelete() {
  if (confirm(`Naozaj chceš zmazať termín ${props.deadline.title}?`)) {
    emit('delete', props.deadline.id)
  }
}
</script>

<template>
  <div class="card deadline" :class="{ done: deadline.done, overdue: isOverdue }">
    <input
      type="checkbox"
      :checked="deadline.done"
      :title="deadline.done ? 'Označiť ako nesplnené' : 'Označiť ako splnené'"
      @change="emit('toggle', deadline.id)"
    >

    <div class="info">
      <strong class="title">{{ deadline.title }}</strong>
      <span class="muted">
        <template v-if="subjectName">{{ subjectName }} · </template>{{ deadline.type }}
      </span>
    </div>

    <div class="date">
      <span>{{ formatDate(deadline.date) }}</span>
      <span v-if="isOverdue" class="overdue-label">Zmeškané</span>
      <span v-else-if="deadline.done" class="done-label">Splnené</span>
    </div>

    <button class="btn btn-small btn-outline" @click="confirmDelete">Zmazať</button>
  </div>
</template>

<style scoped>
.deadline {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.75rem 1rem;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.date {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 0.9rem;
  white-space: nowrap;
}

.overdue {
  border-left: 4px solid var(--color-danger);
}

.overdue-label {
  color: var(--color-danger);
  font-weight: 600;
}

.done-label {
  color: var(--color-primary);
  font-weight: 600;
}

.done .title {
  text-decoration: line-through;
  color: var(--color-muted);
}
</style>
