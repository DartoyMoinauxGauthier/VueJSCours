import axios from 'axios'

// Instance axios partagée
const api = axios.create({
  baseURL: 'https://morpion-api.edu.netlor.fr',
  headers: {
    'Content-Type': 'application/json',
    // Clé depuis .env.local
    Authorization: `key=${import.meta.env.VITE_API_KEY}`,
  },
})

export default api
