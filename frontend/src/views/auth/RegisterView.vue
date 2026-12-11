<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
const auth = useAuthStore()
const router = useRouter()
const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const fieldErrors = ref({})
async function submitRegister() {
 errorMessage.value = ''
 fieldErrors.value = {}
 if (!username.value.trim()) {
 fieldErrors.value.username = ['Username is required.']
 }
 if (!email.value.trim()) {
 fieldErrors.value.email = ['Email is required.']
 } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
 fieldErrors.value.email = ['Enter a valid email address.']
 }
 if (!password.value) {
 fieldErrors.value.password = ['Password is required.']
 }
 if (!confirmPassword.value) {
 fieldErrors.value.confirmPassword = ['Please confirm your password.']
 } else if (password.value !== confirmPassword.value) {
 fieldErrors.value.confirmPassword = ['Passwords do not match.']
 }
 if (Object.keys(fieldErrors.value).length) return
 try {
 await auth.register({
 username: username.value,
 email: email.value,
 password: password.value,
 password_confirmation: confirmPassword.value
 })
 router.push({ name: 'login' }) // or 'dashboard', depending on what was agreed
 } catch (error) {
 const data = error.response?.data
 if (data?.errors) {
 fieldErrors.value = data.errors
 } else {
 errorMessage.value = data?.message || 'Registration failed. Please try again.'
 }
 }
}
</script>
<template>
 <main>
 <h1>Register</h1>
 <form @submit.prevent="submitRegister" novalidate>
 <label>Username</label>
 <input v-model="username" required />
 <p v-for="msg in fieldErrors.username" :key="msg">{{ msg }}</p>
 <label>Email</label>
 <input v-model="email" type="email" required />
 <p v-for="msg in fieldErrors.email" :key="msg">{{ msg }}</p>
 <label>Password</label>
 <input v-model="password" type="password" required />
 <p v-for="msg in fieldErrors.password" :key="msg">{{ msg }}</p>
 <label>Confirm password</label>
 <input v-model="confirmPassword" type="password" required />
 <p v-for="msg in fieldErrors.confirmPassword" :key="msg">{{ msg }}</p>
 <button type="submit">Register</button>
 <p v-if="errorMessage">{{ errorMessage }}</p>
 </form>
 </main>
</template>