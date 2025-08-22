<template>
  <div class="app-header">PokeDemoX</div>

  <div class="login-container">
    <h2>Login</h2>

    <form @submit.prevent="submit">
      <div class="form-group">
        <label for="email">Email:</label>
        <input
          type="email"
          id="email"
          v-model="creds.email"
          :class="{ 'error-field': errors.email }"
          placeholder="Enter your email"
        />
        <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
      </div>

      <div class="form-group">
        <label for="password">Password:</label>
        <input
          type="password"
          id="password"
          v-model="creds.password"
          :class="{ 'error-field': errors.password }"
          placeholder="Enter your password"
        />
        <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
      </div>

      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Logging in...' : 'Login' }}
      </button>
    </form>

    <div style="min-height: 60px">
      <div v-if="message.message" :class="message.style" class="message">
        {{ message.message }}
      </div>
    </div>

    <div style="min-height: 60px">
      Don't have an account? <RouterLink to="/register">Register</RouterLink>
    </div>
  </div>
</template>

<style>
.login-container {
  width: 480px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
}

input.error-field {
  border-color: #dc3545;
}

.message {
  margin-top: 15px;
  padding: 10px;
  border-radius: 4px;
  text-align: center;
}

.success-message {
  background: #d4edda;
  color: #155724;
}

.error-message {
  color: #dc3545;
  font-size: 14px;
  margin-top: 5px;
}
</style>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { validateEmail, validatePassword } from '@/utils.ts'
import { userService } from '@/services/user_service.ts'
import router from '@/router'

const creds = reactive({
  email: '',
  password: '',
})

const errors = reactive<{ email: string; password: string }>({ email: '', password: '' })
const message = reactive<{ message: string; style: string }>({ message: '', style: '' })
const isLoading = ref(false)

const validateForm = () => {
  errors.email = ''
  errors.password = ''

  const emailError = validateEmail(creds.email)
  const passwordError = validatePassword(creds.password)

  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError

  return !emailError && !passwordError
}

const submit = async () => {
  if (isLoading.value) return

  message.message = ''

  if (!validateForm()) {
    return
  }

  isLoading.value = true

  try {
    const result = await userService.login(creds)

    message.message = `Success!`
    message.style = 'success-message'
  } catch (error: any) {
    message.message = error.message
    message.style = 'error-message'
  } finally {
    isLoading.value = false
  }
}
</script>
