<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  subject: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['save', 'cancel'])

const name = ref(props.subject?.name ?? '')
const code = ref(props.subject?.code ?? '')
const credits = ref(props.subject?.credits ?? 5)
const teacher = ref(props.subject?.teacher ?? '')
const error = ref('')

const isEditing = computed(() => props.subject !== null)

function submit() {
  if (name.value.trim().length < 3) {
    error.value = 'Názov predmetu musí mať aspoň 3 znaky.'
    return
  }
  if (code.value.trim() === '') {
    error.value = 'Zadaj skratku predmetu.'
    return
  }
  if (!Number.isInteger(credits.value) || credits.value < 1 || credits.value > 30) {
    error.value = 'Počet kreditov musí byť celé číslo od 1 do 30.'
    return
  }

  emit('save', {
    name: name.value.trim(),
    code: code.value.trim().toUpperCase(),
    credits: credits.value,
    teacher: teacher.value.trim(),
  })
}
</script>

<template>
  <form class="card subject-form" @submit.prevent="submit">
    <h2>{{ isEditing ? 'Upraviť predmet' : 'Nový predmet' }}</h2>

    <div class="fields">
      <div class="field field-wide">
        <label for="subject-name">Názov</label>
        <input id="subject-name" v-model="name" type="text" placeholder="napr. Frontendové technológie">
      </div>
      <div class="field">
        <label for="subject-code">Skratka</label>
        <input id="subject-code" v-model="code" type="text" placeholder="napr. FT">
      </div>
      <div class="field">
        <label for="subject-credits">Kredity</label>
        <input id="subject-credits" v-model.number="credits" type="number" min="1" max="30">
      </div>
      <div class="field field-wide">
        <label for="subject-teacher">Vyučujúci</label>
        <input id="subject-teacher" v-model="teacher" type="text" placeholder="nepovinné">
      </div>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="actions">
      <button type="submit" class="btn">{{ isEditing ? 'Uložiť zmeny' : 'Pridať predmet' }}</button>
      <button type="button" class="btn btn-outline" @click="emit('cancel')">Zrušiť</button>
    </div>
  </form>
</template>

<style scoped>
.subject-form {
  margin-bottom: 1.5rem;
}

.subject-form h2 {
  margin-top: 0;
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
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
