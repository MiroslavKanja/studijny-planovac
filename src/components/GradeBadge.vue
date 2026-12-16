<script setup>
import { computed } from 'vue'

const props = defineProps({
  grade: {
    type: String,
    default: null,
  },
})

const colorClass = computed(() => {
  if (props.grade === null) {
    return 'none'
  }
  if (props.grade === 'FX') {
    return 'fail'
  }
  if (props.grade === 'A' || props.grade === 'B') {
    return 'good'
  }
  return 'ok'
})
</script>

<template>
  <span class="grade-badge" :class="colorClass">{{ grade ?? 'Nehodnotené' }}</span>
</template>

<style scoped>
.grade-badge {
  display: inline-block;
  min-width: 2.2rem;
  text-align: center;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
}

.good {
  background: #d9f2e3;
  color: #1e6b3f;
}

.ok {
  background: #fff1cc;
  color: #8a6100;
}

.fail {
  background: #fadbd8;
  color: var(--color-danger);
}

.none {
  background: #eceff2;
  color: var(--color-muted);
  font-weight: 600;
}
</style>
