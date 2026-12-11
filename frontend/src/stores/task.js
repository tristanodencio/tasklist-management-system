// frontend/src/stores/task.js
import { defineStore } from 'pinia'
import api from '../services/api'
export const useTaskStore = defineStore('task', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchTasks() {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('tasks/')
        this.items = response.data
      } catch (error) {
        this.error = 'Could not load tasks.'
        throw error
      } finally {
        this.loading = false
      }
    },
    async createTask(data) {
      const response = await api.post('tasks/', data)
      this.items.unshift(response.data)
       return response.data
    },
    async updateTask(id, data) {
      const response = await api.patch(`tasks/${id}/`, data)
      const index = this.items.findIndex(task => task.id === id)
      if (index !== -1) this.items[index] = response.data
      return response.data
    },
    async deleteTask(id) {
      await api.delete(`tasks/${id}/`)
      this.items = this.items.filter(task => task.id !== id)
    }
  }
})