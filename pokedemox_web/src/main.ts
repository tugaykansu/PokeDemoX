import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { usePokemonStore } from '@/stores/pokemon_store.ts'
import axios from 'axios'

axios.defaults.baseURL = 'http://localhost:3000'
axios.defaults.withCredentials = true

export default axios

const app = createApp(App)

app.use(createPinia())
app.use(router)

const pokemonStore = usePokemonStore()
pokemonStore.fetchPokemonNames()

app.mount('#app')
