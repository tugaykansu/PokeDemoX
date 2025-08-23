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
      <RouterLink to="/home">
        <img src="@/assets/icons/home.svg" alt="home" height="32" width="32" />
      </RouterLink>
      <RouterLink to="/pokedex">
        <img src="@/assets/icons/pokedex.svg" alt="pokedex" height="32" width="32" />
      </RouterLink>
      <RouterLink to="/pokeball_belt">
        <img src="@/assets/icons/belt.svg" alt="belt" height="32" width="32" />
      </RouterLink>
      <RouterLink to="/user">
        <img src="@/assets/icons/user.svg" alt="user" height="32" width="32" />
      </RouterLink>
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
  padding: 12px 24px;
  box-shadow:
    0 4px 8px 0 rgba(222, 222, 222, 0.2),
    0 6px 20px 0 rgba(0, 0, 0, 0.19);
}

.side-nav {
  grid-area: side-nav;
}

.body {
  grid-area: body;
  padding: 0 16px;
}

.bottom-nav {
  grid-area: bottom-nav;
  position: sticky;
  bottom: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  background-color: var(--color-background);
  box-shadow:
    0 4px 8px 0 rgba(0, 0, 0, 0.19),
    0 6px 20px 0 rgba(222, 222, 222, 0.2);
}

nav {
  font-size: 20px;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: block;
  padding: 0 1rem;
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
    grid-template-rows: 80px 1fr;
  }
}

@media (max-width: 767px) {
  .responsive-layout {
    grid-template-areas:
      'header'
      'body'
      'bottom-nav';
    grid-template-rows: 80px 1fr 60px;
  }
}
</style>
