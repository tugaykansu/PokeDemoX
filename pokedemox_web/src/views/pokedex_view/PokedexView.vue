<template>
  <div class="pokedex">
    <div class="app-header">Pokedex</div>

    <!--    todo a -->
    <a :href="`/pokemon_details/${n}`" :key="n" v-for="n in activePokemonNames">
      <div class="card">
        {{ capitalize(n) }}
      </div>
    </a>
  </div>
</template>

<style></style>

<script setup lang="ts">
import { usePokemonStore } from '@/stores/pokemon_store.ts'
import { computed } from 'vue'
import { capitalize } from '@/utils.ts'

const pokemonStore = usePokemonStore()

let activePokemonNames = computed(() => pokemonStore.pokemonNames.filter((e) => true))
</script>
