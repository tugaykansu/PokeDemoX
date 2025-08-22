<template>
  <div class="app-header">PokeDemoX</div>

  <div class="register-container">
    <h2>Register</h2>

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

      <div class="form-group">
        <label class="checkbox-label">
          <input
            type="checkbox"
            v-model="creds.accepted"
            :class="{ 'error-field': errors.accepted }"
          />
          I have read and accepted the <a href="/terms" target="_blank">Terms & Conditions.</a>
        </label>
        <div v-if="errors.accepted" class="error-message">{{ errors.accepted }}</div>
      </div>

      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Registering...' : 'Register' }}
      </button>
    </form>

    <div style="min-height: 60px">
      <div v-if="message.message" :class="message.style" class="message">
        {{ message.message }}
      </div>
    </div>

    <div style="min-height: 60px">
      Already have an account? <RouterLink to="/login">Login</RouterLink>
    </div>
  </div>
</template>

<style>
.register-container {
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

.checkbox-label {
  display: flex;
  align-items: center;
  font-weight: normal;
  cursor: pointer;
}

.checkbox-label input[type='checkbox'] {
  width: auto;
  margin-right: 8px;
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

const creds = reactive({
  email: '',
  password: '',
  accepted: false,
})

const errors = reactive({ email: '', password: '', accepted: '' })
const message = reactive({ message: '', style: '' })
const isLoading = ref(false)

const validateForm = () => {
  errors.email = ''
  errors.password = ''
  errors.accepted = ''

  const emailError = validateEmail(creds.email)
  const passwordError = validatePassword(creds.password)
  const acceptedError = !creds.accepted ? 'You must accept the terms & conditions' : ''

  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError
  if (acceptedError) errors.accepted = acceptedError

  return !emailError && !passwordError && !acceptedError
}

const submit = async () => {
  if (isLoading.value) return

  message.message = ''

  if (!validateForm()) {
    return
  }

  isLoading.value = true

  try {
    const result = await userService.register(creds)

    message.message = `Success!`
    message.style = 'success-message'

    await userService.login(creds)
  } catch (error: any) {
    message.message = error.message
    message.style = 'error-message'
  } finally {
    isLoading.value = false
  }
}
</script>
