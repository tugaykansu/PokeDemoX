<script setup lang="ts">
import { usePokemonStore } from '@/stores/pokemon_store.ts'
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { capitalize } from '@/utils.ts'

const route = useRoute()

const pokemonStore = usePokemonStore()

onMounted(() => pokemonStore.fetchPokemonByName(route.params.name as string))
const pokemon = computed(() => pokemonStore.selectedPokemon)
</script>

<template>
  <div v-if="pokemon" class="pokemon-page">
    <div class="app-header">{{ capitalize(pokemon.name) }}</div>
    <p><strong>ID:</strong> {{ pokemon.id }}</p>
    <p><strong>Order:</strong> {{ pokemon.order }}</p>

    <div class="mb-2">
      <strong>Types:</strong>
      <span v-for="t in pokemon.types" :key="t" class="badge">{{ t }}</span>
    </div>

    <div class="mb-2">
      <strong>Abilities:</strong>
      <span v-for="a in pokemon.abilities" :key="a" class="badge">{{ a }}</span>
    </div>

    <div>
      <strong>Moves:</strong>
      <ul>
        <li v-for="m in pokemon.moves" :key="m">{{ m }}</li>
      </ul>
    </div>
  </div>

  <div v-else>Loading Pokémon...</div>
</template>

<style scoped>
.pokemon-page {
  padding: 1rem;
}

.badge {
  display: inline-block;
  background-color: #eee;
  color: #333;
  border-radius: 0.25rem;
  padding: 0.25rem 0.5rem;
  margin-right: 0.25rem;
  margin-bottom: 0.25rem;
}
</style>
