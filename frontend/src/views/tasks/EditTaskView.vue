
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTaskStore } from '../../stores/task'
import TaskForm from '../../components/TaskForm.vue'

const router = useRouter()
const route = useRoute()
const taskStore = useTaskStore()

const task = ref({
  title: '',
  description: '',
  is_completed: false
})

const errorMessage = ref('')
const loading = ref(false)

onMounted(async () => {
  try {
    await taskStore.fetchTasks()

    const existingTask = taskStore.items.find(
      item => String(item.id) === String(route.params.id)
    )

    if (!existingTask) {
      errorMessage.value = 'Task not found.'
      return
    }

    task.value = {
      title: existingTask.title,
      description: existingTask.description,
      is_completed: existingTask.is_completed
    }

  } catch (error) {
    errorMessage.value = 'Unable to load task.'
  }
})

async function updateTask() {
  errorMessage.value = ''
  loading.value = true

  try {
    await taskStore.updateTask(
      route.params.id,
      task.value
    )

    router.push({ name: 'dashboard' })

  } catch (error) {
    errorMessage.value = 'Failed to update task.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section>
    <h1>Edit Task</h1>
    <p>Update your task information.</p>

    <p v-if="errorMessage">
      {{ errorMessage }}
    </p>

    <TaskForm
      v-if="task.title || !loading"
      v-model="task"
      submit-label="Update Task"
      @submit="updateTask"
    />

    <p v-if="loading">Updating task...</p>

    <button @click="router.push({ name: 'dashboard' })">
      Cancel
    </button>
  </section>
</template>
