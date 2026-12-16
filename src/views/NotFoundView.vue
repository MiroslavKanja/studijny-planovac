<template>
  <div class="card not-found">
    <h1>404</h1>
    <p>Stránka, ktorú hľadáš, neexistuje.</p>
    <RouterLink :to="{ name: 'home' }" class="btn">Späť na prehľad</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  text-align: center;
  padding: 2rem;
}
</style>
