import axios from 'axios'
import { useUserStore } from '@/stores/user_store.ts'
import router from '@/router'

export class User {
  email: string

  constructor(email: string) {
    this.email = email
  }
}

export const userService = {
  register: (credentials: any) => {
    return axios.post('/register', { username: credentials.email, password: credentials.password })
  },

  login: async (credentials: any) => {
    try {
      const res = await axios.post('/login', {
        username: credentials.email,
        password: credentials.password,
      })

      const jwt_token = res.data.jwt_token
      const userStore = useUserStore()
      userStore.user = new User(credentials.email)
      userStore.jwt_token = jwt_token
      localStorage.setItem('jwt_token', jwt_token)

      router.push('/home')
    } catch (err) {
      console.error('Login failed', err)
      throw err
    }
  },

  logout: () => {
    const userStore = useUserStore()
    userStore.user = null
    userStore.jwt_token = null
    localStorage.removeItem('jwt_token')
    router.push('/login')
  },

  async init() {
    const token = localStorage.getItem('jwt_token')
    if (!token) return

    try {
      const res = await axios.get('/user', {
        headers: { Authorization: `Bearer ${token}` },
      })
      console.log(res)
      useUserStore().user = new User(res.data.email)
    } catch (err) {
      console.warn('Token invalid, logging out')
      localStorage.removeItem('jwt_token')
      useUserStore().user = null
    }
  },
}
