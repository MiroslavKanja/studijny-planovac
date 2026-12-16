<script setup>
import { ref } from 'vue'
import { DEADLINE_TYPES } from '../data/deadlineTypes'

const props = defineProps({
  subjects: {
    type: Array,
    required: true,
  },
  defaultSubjectId: {
    type: Number,
    default: null,
  },
})

const emit = defineEmits(['save', 'cancel'])

const title = ref('')
const subjectId = ref(props.defaultSubjectId ?? props.subjects[0]?.id ?? null)
const date = ref('')
const type = ref(DEADLINE_TYPES[0])
const error = ref('')

function submit() {
  if (title.value.trim().length < 3) {
    error.value = 'Názov termínu musí mať aspoň 3 znaky.'
    return
  }
  if (subjectId.value === null) {
    error.value = 'Vyber predmet.'
    return
  }
  if (date.value === '') {
    error.value = 'Zadaj dátum.'
    return
  }

  emit('save', {
    title: title.value.trim(),
    subjectId: subjectId.value,
    date: date.value,
    type: type.value,
  })
}
</script>

<template>
  <form class="card deadline-form" @submit.prevent="submit">
    <h2>Nový termín</h2>

    <div class="fields">
      <div class="field field-wide">
        <label for="deadline-title">Názov</label>
        <input id="deadline-title" v-model="title" type="text" placeholder="napr. Odovzdanie zadania 2">
      </div>
      <div class="field">
        <label for="deadline-subject">Predmet</label>
        <select id="deadline-subject" v-model.number="subjectId">
          <option v-for="subject in subjects" :key="subject.id" :value="subject.id">
            {{ subject.name }}
          </option>
        </select>
      </div>
      <div class="field">
        <label for="deadline-type">Typ</label>
        <select id="deadline-type" v-model="type">
          <option v-for="item in DEADLINE_TYPES" :key="item" :value="item">{{ item }}</option>
        </select>
      </div>
      <div class="field">
        <label for="deadline-date">Dátum</label>
        <input id="deadline-date" v-model="date" type="date">
      </div>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="actions">
      <button type="submit" class="btn">Pridať termín</button>
      <button type="button" class="btn btn-outline" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>

<style scoped>
.deadline-form {
  margin-bottom: 1.5rem;
}

.deadline-form h2 {
  margin-top: 0;
}

.fields {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem 1rem;
}

.field-wide {
  grid-column: 1 / -1;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

@media (max-width: 600px) {
  .fields {
    grid-template-columns: 1fr;
  }
}
</style>
