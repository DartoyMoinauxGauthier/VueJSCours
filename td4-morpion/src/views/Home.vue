<script>
// Menu principal
export default {
  name: 'HomeView',
}
</script>

<template>
  <main class="home">
    <h1>Morpion</h1>
    <nav class="menu">
      <!-- Vers profil -->
      <button type="button" @click="$router.push({ name: 'profile' })">Mon profil</button>
      <button type="button">Nouvelle partie</button>
      <button type="button">Rejoindre une partie</button>
    </nav>
  </main>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 2rem;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(320px, 90vw);
}

.menu button {
  padding: 1rem;
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;
}
</style>
