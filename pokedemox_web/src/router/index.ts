import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import LoginView from '@/views/login_view/LoginView.vue'
import RegisterView from '@/views/register_view/RegisterView.vue'
import ResponsiveLayout from '@/components/ResponsiveLayout.vue'
import { useUserStore } from '@/stores/user_store.ts'
import { inject } from 'vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },

    {
      path: '/',
      component: ResponsiveLayout,
      children: [
        {
          path: '',
          redirect: '/register',
        },
        {
          path: 'home',
          name: 'home',
          component: () => import('../views/home_view/HomeView.vue'),
        },
        {
          path: 'pokedex',
          name: 'pokedex',
          component: () => import('../views/pokedex_view/PokedexView.vue'),
        },
        {
          path: 'pokemon_details/:name',
          name: 'pokemon_details',
          component: () => import('../views/pokemon_details_view/PokemonDetailsView.vue'),
        },
        {
          path: 'pokeball_belt',
          name: 'pokeball_belt',
          component: () => import('@/views/pokeball_belt_view/PokeballBeltView.vue'),
          meta: { requiresAuth: true },
        },
        {
          path: 'user',
          name: 'user',
          component: () => import('../views/user_view/UserView.vue'),
          meta: { requiresAuth: true },
        },
      ],
    },

    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (
    to.name !== 'login' &&
    to.name !== 'register' &&
    to.matched.some((record) => record.meta.requiresAuth) &&
    !useUserStore().isLoggedIn
  ) {
    next({ name: 'login' })
  } else {
    next()
  }
})

export default router
