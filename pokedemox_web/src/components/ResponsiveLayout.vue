<template>
  <div class="responsive-layout">
    <div class="header">
      <div class="app-header">PokeDemoX</div>
    </div>

    <nav v-if="!isMobile" class="side-nav">
      <RouterLink to="/home">Home</RouterLink>
      <RouterLink to="/pokedex">Pokedex</RouterLink>
      <RouterLink to="/pokeball_belt">Pokeball Belt</RouterLink>
      <RouterLink to="/user">User</RouterLink>
    </nav>

    <div class="body">
      <RouterView />
    </div>

    <div v-if="isMobile" class="bottom-nav">
      <p>bottom nav</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const isMobile = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>

<style scoped>
.responsive-layout {
  display: grid;
  width: 100vw;
  height: 100vh;
}

.header {
  grid-area: header;
}

.side-nav {
  grid-area: side-nav;
}

.body {
  grid-area: body;
}

.bottom-nav {
  grid-area: bottom-nav;
}

nav {
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 768px) {
  .responsive-layout {
    grid-template-areas:
      'header header'
      'side-nav body';
    grid-template-columns: 20% 80%;
    grid-template-rows: 120px 1fr;
  }
}

@media (max-width: 767px) {
  .responsive-layout {
    grid-template-areas:
      'header'
      'body'
      'bottom-nav';
    grid-template-rows: 60px 1fr 60px;
  }
}
</style>
