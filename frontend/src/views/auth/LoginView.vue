<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
const auth = useAuthStore()
const router = useRouter()
const username = ref('')
const password = ref('')
const errorMessage = ref('')
const fieldErrors = ref({})
async function submitLogin() {
 errorMessage.value = ''
 fieldErrors.value = {}
 if (!username.value.trim()) {
 fieldErrors.value.username = ['Username is required.']
 }
 if (!password.value) {
 fieldErrors.value.password = ['Password is required.']
 }
 if (Object.keys(fieldErrors.value).length) return
 try {
 await auth.login({
 username: username.value,
 password: password.value
 })
 router.push({ name: 'dashboard' }) // replace with the route name agreed with Member 7
 } catch (error) {
 const data = error.response?.data
 if (data?.errors) {
 fieldErrors.value = data.errors
 } else {
 errorMessage.value = data?.message || 'Login failed. Check your details.'
 }
 }
}
</script>
<template>
 <main>
 <h1>Login</h1>
 <form @submit.prevent="submitLogin" novalidate>
 <label>Username</label>
 <input v-model="username" required />
 <p v-for="msg in fieldErrors.username" :key="msg">{{ msg }}</p>
 <label>Password</label>
 <input v-model="password" type="password" required />
 <p v-for="msg in fieldErrors.password" :key="msg">{{ msg }}</p>
 <button type="submit">Log in</button>
 <p v-if="errorMessage">{{ errorMessage }}</p>
 </form>
 </main>
</template>