<template>
  <div class="belt">
    <div class="app-header">Pokeball Belt</div>

    <!--    todo a -->
    <a :href="`/pokemon_details/${n}`" :key="n" v-for="n in pokeballBeltStore.belt">
      <div class="card">
        {{ capitalize(n) }}
      </div>
    </a>
  </div>
</template>

<style></style>

<script setup lang="ts">
import { computed } from 'vue'
import { capitalize } from '@/utils.ts'
import { usePokeballBeltStore } from '@/stores/pokeball_belt_store.ts'

const pokeballBeltStore = usePokeballBeltStore()

// let pokemonNames = computed(() => pokeballBeltStore.belt)
</script>
