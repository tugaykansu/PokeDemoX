import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '@/services/user_service.ts'

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const jwt_token = ref<string | null>(localStorage.getItem('jwt_token'))

  const isLoggedIn = computed(() => jwt_token.value !== null && jwt_token.value !== '-')

  return { user, jwt_token, isLoggedIn }
})
