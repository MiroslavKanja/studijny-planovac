<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  note: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="card stat-card">
    <span class="title">{{ title }}</span>
    <strong class="value">{{ value }}</strong>
    <span v-if="note" class="muted note">{{ note }}</span>
  </div>
</template>

<style scoped>
.stat-card {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.title {
  font-size: 0.9rem;
  color: var(--color-muted);
}

.value {
  font-size: 1.8rem;
  color: var(--color-primary);
}

.note {
  font-size: 0.85rem;
}
</style>
