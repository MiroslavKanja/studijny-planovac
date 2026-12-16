<script setup>
defineProps({
  id: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <h1>Detail predmetu</h1>
  <p class="muted">Predmet s ID {{ id }}.</p>
  <RouterLink :to="{ name: 'subjects' }" class="btn btn-outline">Späť na predmety</RouterLink>
</template>
