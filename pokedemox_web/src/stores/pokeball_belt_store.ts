import { defineStore } from 'pinia'
import { ref } from 'vue'
import { pokeballBeltService } from '@/services/pokeball_belt_service.ts'

export const usePokeballBeltStore = defineStore('pokeballBelt', () => {
  const belt = ref<string[]>([])
  const loading = ref(false)
  const error = ref(null)

  const fetchBelt = async () => {
    loading.value = true
    error.value = null
    try {
      const res = await pokeballBeltService.getBelt()
      belt.value = res.data
    } catch (err) {
      console.error(err)
      error.value = err.response?.data || 'Failed to fetch belt'
    } finally {
      loading.value = false
    }
  }

  const addPokemon = async (pokemonName: string) => {
    if (!pokemonName) return
    loading.value = true
    error.value = null
    try {
      await pokeballBeltService.addPokemon(pokemonName)
      belt.value.push(pokemonName)
    } catch (err) {
      console.error(err)
      error.value = err.response?.data || 'Failed to add Pokemon'
    } finally {
      loading.value = false
    }
  }

  const removePokemon = async (pokemonName: string) => {
    loading.value = true
    error.value = null
    try {
      await pokeballBeltService.removePokemon(pokemonName)
      belt.value = belt.value.filter((p) => p !== pokemonName)
    } catch (err) {
      console.error(err)
      error.value = err.response?.data || 'Failed to remove Pokemon'
    } finally {
      loading.value = false
    }
  }

  const hasPokemon = (pokemonName: string) => {
    return belt.value.some((p) => p == pokemonName)
  }

  return { belt, loading, error, fetchBelt, addPokemon, removePokemon, hasPokemon }
})
