import { computed, readonly, ref } from 'vue'
import { defineStore } from 'pinia'
import { Pokemon, pokemonService } from '@/services/pokemon_service.ts'

export const usePokemonStore = defineStore('pokemon', () => {
  const pokemonNames = ref<string[]>([])
  const pokemons = ref<Map<string, Pokemon>>(new Map())
  const selectedPokemon = ref<Pokemon | null>(null)
  const loading = ref(false)
  const error = ref<string>('')
  const isInitialized = ref(false)

  const fetchPokemonNames = async () => {
    if (isInitialized.value) {
      return
    }

    loading.value = true
    error.value = ''

    try {
      const response = await pokemonService.fetchPokemonNames()
      pokemonNames.value = response.map((pokemon: any) => pokemon.name)
      isInitialized.value = true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch Pokemon list'
      console.error('Error fetching Pokemon list:', err)
    } finally {
      loading.value = false
    }
  }

  const fetchPokemonByName = async (nameOrId: string | number): Promise<Pokemon | null> => {
    const searchKey = String(nameOrId).toLowerCase()

    const cachedPokemon = pokemons.value.get(searchKey)
    if (cachedPokemon) {
      selectedPokemon.value = cachedPokemon
      return cachedPokemon
    }

    loading.value = true
    error.value = ''

    try {
      const response = await pokemonService.fetchPokemonByName(nameOrId)
      const pokemon = new Pokemon(response)

      pokemons.value.set(pokemon.name.toLowerCase(), pokemon)
      if (pokemon.id.toString() !== pokemon.name.toLowerCase()) {
        pokemons.value.set(pokemon.id.toString(), pokemon)
      }

      if (!pokemonNames.value.includes(pokemon.name)) {
        pokemonNames.value.push(pokemon.name)
      }

      selectedPokemon.value = pokemon
      return pokemon
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch Pokemon'
      console.error('Error fetching Pokemon:', err)
      selectedPokemon.value = null
      return null
    } finally {
      loading.value = false
    }
  }

  const searchPokemonName = (query: string): string[] => {
    if (!query || query.length < 2) return []

    const lowerQuery = query.toLowerCase()
    return pokemonNames.value.filter((pokemon) => pokemon.toLowerCase().includes(lowerQuery))
  }

  return {
    pokemonNames: readonly(pokemonNames),
    pokemons: readonly(pokemons),
    selectedPokemon: readonly(selectedPokemon),
    loading: readonly(loading),
    error: readonly(error),
    isInitialized: readonly(isInitialized),

    fetchPokemonNames,
    fetchPokemonByName,
    searchPokemonName,
  }
})
