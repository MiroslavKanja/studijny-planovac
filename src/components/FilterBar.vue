<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
  subjects: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

const statuses = [
  { value: 'all', label: 'Všetky' },
  { value: 'open', label: 'Nesplnené' },
  { value: 'done', label: 'Splnené' },
]

function update(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<template>
  <div class="card filter-bar">
    <div class="subject-filter">
      <label for="filter-subject">Predmet</label>
      <select
        id="filter-subject"
        :value="modelValue.subject"
        @change="update('subject', $event.target.value)"
      >
        <option value="all">Všetky predmety</option>
        <option v-for="subject in subjects" :key="subject.id" :value="subject.id">
          {{ subject.name }}
        </option>
      </select>
    </div>

    <div class="status-filter">
      <span class="label">Stav</span>
      <div class="buttons">
        <button
          v-for="status in statuses"
          :key="status.value"
          type="button"
          class="btn btn-small"
          :class="{ 'btn-outline': modelValue.status !== status.value }"
          @click="update('status', status.value)"
        >
          {{ status.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem 2rem;
  margin-bottom: 1rem;
}

.subject-filter {
  flex: 1;
  min-width: 220px;
}

.label {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.buttons {
  display: flex;
  gap: 0.4rem;
}
</style>
