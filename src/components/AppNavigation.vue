<script setup>
import { RouterLink } from 'vue-router'

const links = [
  { name: 'home', label: 'Prehľad' },
  { name: 'subjects', label: 'Predmety' },
  { name: 'deadlines', label: 'Termíny' },
  { name: 'grades', label: 'Známky' },
]
</script>

<template>
  <nav class="nav">
    <RouterLink
      v-for="link in links"
      :key="link.name"
      :to="{ name: link.name }"
      class="nav-link"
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

.nav-link.router-link-exact-active {
  background: #fff;
  color: var(--color-primary);
  font-weight: 600;
}
</style>
