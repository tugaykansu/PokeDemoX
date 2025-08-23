<script setup lang="ts">
import { usePokemonStore } from '@/stores/pokemon_store.ts'
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { capitalize } from '@/utils.ts'
import { usePokeballBeltStore } from '@/stores/pokeball_belt_store.ts'
import type {Pokemon} from "@/services/pokemon_service.ts";
const route = useRoute()

const pokemonStore = usePokemonStore()
const pokeballBeltStore = usePokeballBeltStore()

onMounted(() => pokemonStore.fetchPokemonByName(route.params.name as string))
const pokemon = computed(() => pokemonStore.selectedPokemon)

const hasPokemon = computed(() => pokeballBeltStore.hasPokemon(route.params.name as string))

function togglePokemon() {
  if(hasPokemon.value) {
    pokeballBeltStore.removePokemon(route.params.name as string)
  } else {
    pokeballBeltStore.addPokemon(route.params.name as string)
  }
}
</script>

<template>
  <div v-if="pokemon" class="pokemon-page">
    <div class="app-header">
      <div>{{ capitalize(pokemon.name) }}</div>
      <button
        @click="togglePokemon()"
        style="height: 40px; width: 80px"
        :class="{ 'red-button': !hasPokemon }"
      >
        {{ hasPokemon ? 'Leave' : 'Catch' }}
      </button>
    </div>
    <p><strong>ID:</strong> {{ pokemon.id }}</p>
    <p><strong>Order:</strong> {{ pokemon.order }}</p>

    <div class="mb-2">
      <strong>Types:</strong>
      <span v-for="t in pokemon.types" :key="t" class="tag">{{ t }}</span>
    </div>

    <div class="mb-2">
      <strong>Abilities:</strong>
      <span v-for="a in pokemon.abilities" :key="a" class="tag">{{ a }}</span>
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
.app-header {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
}

.pokemon-page {
  padding: 1rem;
}

.tag {
  display: inline-block;
  background-color: #eee;
  color: #333;
  border-radius: 0.25rem;
  padding: 0.25rem 0.5rem;
  margin: 0.25rem;
}
</style>
