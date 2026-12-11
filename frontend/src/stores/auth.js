// frontend/src/stores/auth.js
import { defineStore } from 'pinia'
import api from '../services/api'
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    accessToken: localStorage.getItem('access_token')
  }),
  actions: {
    async login(credentials) {
      const response = await api.post('login/', credentials)
      this.accessToken = response.data.access
      localStorage.setItem('access_token', response.data.access)
      localStorage.setItem('refresh_token', response.data.refresh)
    },
    async register(details) {
      return api.post('register/', details)
    },
    logout() {
      this.accessToken = null
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    }
  }
})