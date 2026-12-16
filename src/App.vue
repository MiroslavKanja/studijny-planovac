<script setup>
import { RouterView } from 'vue-router'
import AppNavigation from './components/AppNavigation.vue'
</script>

<template>
  <header class="app-header">
    <div class="container">
      <span class="logo">Študijný plánovač</span>
      <AppNavigation />
    </div>
  </header>

  <main class="container app-main">
    <RouterView />
  </main>

  <footer class="app-footer">
    <div class="container">Semestrálny projekt – Frontendové technológie</div>
  </footer>
</template>

<style scoped>
.app-header {
  background: var(--color-primary);
  color: #fff;
}

.app-header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  min-height: 60px;
}

.logo {
  font-weight: 700;
  font-size: 1.25rem;
}

.app-main {
  flex: 1;
  padding-top: 1.5rem;
  padding-bottom: 2rem;
}

.app-footer {
  border-top: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 0.875rem;
  padding: 1rem 0;
}
</style>
