import axios from 'axios'

// Ex. 3 : instance axios préconfigurée, réutilisée pour tous les appels à l'API.
// La clé API est lue depuis .env.local (VITE_API_KEY) pour ne pas la mettre en dur dans le code.
const api = axios.create({
  baseURL: 'https://morpion-api.edu.netlor.fr',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `key=${import.meta.env.VITE_API_KEY}`,
  },
})

export default api
