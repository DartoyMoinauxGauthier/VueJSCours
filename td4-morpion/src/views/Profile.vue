<script>
import api from '@/api'

// Erreurs API normalisées
function extractErrors(error) {
  const errors = error.response?.data?.errors
  if (Array.isArray(errors)) return errors
  if (errors && typeof errors === 'object') return Object.values(errors).flat()
  return [error.response?.data?.message ?? 'Une erreur inattendue est survenue.']
}

// Édition du profil
export default {
  name: 'ProfileView',
  // Charge le profil
  beforeRouteEnter(to, from, next) {
    api
      .get('/api/profile')
      .then(({ data }) => next((vm) => (vm.user = data)))
      .catch((error) => next((vm) => (vm.errors = extractErrors(error))))
  },
  data() {
    return {
      user: null,
      errors: [],
      saved: false,
    }
  },
  methods: {
    // Enregistre le profil
    save() {
      this.errors = []
      this.saved = false
      api
        .put('/api/profile', this.user)
        .then(({ data }) => {
          this.user = data
          this.saved = true
        })
        .catch((error) => (this.errors = extractErrors(error)))
    },
  },
}
</script>

<template>
  <main class="profile">
    <header class="profile-header">
      <h1>Mon profil</h1>
      <RouterLink :to="{ name: 'home' }" class="close" aria-label="Retour à l'accueil">✕</RouterLink>
    </header>

    <!-- Liste erreurs -->
    <ul v-if="errors.length" class="errors">
      <li v-for="(error, index) in errors" :key="index">{{ error }}</li>
    </ul>
    <p v-if="saved" class="success">Profil enregistré.</p>

    <!-- Après chargement -->
    <form v-if="user" class="profile-form" @submit.prevent="save">
      <label>
        Surnom
        <input v-model="user.name" type="text" />
      </label>
      <label>
        Email
        <input v-model="user.email" type="email" />
      </label>
      <button type="submit">Enregistrer</button>
    </form>
  </main>
</template>

<style scoped>
.profile {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  gap: 1.5rem;
}

.profile-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(360px, 90vw);
}

.close {
  font-size: 1.5rem;
  text-decoration: none;
  color: inherit;
}

.profile-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: min(360px, 90vw);
}

.profile-form label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-weight: 600;
}

.profile-form input {
  padding: 0.5rem;
  font-size: 1rem;
}

.errors {
  width: min(360px, 90vw);
  margin: 0;
  padding: 0.75rem 1rem 0.75rem 2rem;
  color: #b00020;
  background: #fdecee;
  border-radius: 4px;
}

.success {
  margin: 0;
  color: #1b5e20;
}
</style>
