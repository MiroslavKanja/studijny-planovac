<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const links = [
  { name: 'home', label: 'Prehľad' },
  { name: 'subjects', label: 'Predmety' },
  { name: 'deadlines', label: 'Termíny' },
  { name: 'grades', label: 'Známky' },
]

function isActive(link) {
  return route.name === link.name || (link.name === 'subjects' && route.name === 'subject-detail')
}
</script>

<template>
  <nav class="nav">
    <RouterLink
      v-for="link in links"
      :key="link.name"
      :to="{ name: link.name }"
      class="nav-link"
      :class="{ active: isActive(link) }"
    >
      {{ link.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.nav-link {
  color: #fff;
  text-decoration: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.15);
}

.nav-link.active {
  background: #fff;
  color: var(--color-primary);
  font-weight: 600;
}
</style>
