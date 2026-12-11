
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../../stores/task'
import TaskForm from '../../components/TaskForm.vue'

const router = useRouter()
const taskStore = useTaskStore()

const task = ref({
  title: '',
  description: '',
  is_completed: false
})

const errorMessage = ref('')
const successMessage = ref('')
const loading = ref(false)

async function createTask() {
  errorMessage.value = ''
  successMessage.value = ''
  loading.value = true

  try {
    await taskStore.createTask(task.value)

    successMessage.value = 'Task created successfully!'

    router.push({ name: 'dashboard' })

  } catch (error) {
    errorMessage.value =
      'Failed to create task. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section>
    <h1>Create New Task</h1>
    <p>Add a new task to your task list.</p>

    <p v-if="errorMessage">
      {{ errorMessage }}
    </p>

    <p v-if="successMessage">
      {{ successMessage }}
    </p>

    <TaskForm
      v-model="task"
      submit-label="Create Task"
      @submit="createTask"
    />

    <p v-if="loading">Saving task...</p>

    <button @click="router.push({ name: 'dashboard' })">
      Cancel
    </button>
  </section>
</template>
