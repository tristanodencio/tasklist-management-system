// frontend/src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/auth/LoginView.vue'
import RegisterView from '../views/auth/RegisterView.vue'
import DashboardView from '../views/DashboardView.vue'
import CreateTaskView from '../views/tasks/CreateTaskView.vue'
import EditTaskView from '../views/tasks/EditTaskView.vue'
const routes = [
 { path: '/login', name: 'login', component: LoginView },
 { path: '/register', name: 'register', component: RegisterView },
 { path: '/', name: 'dashboard', component: DashboardView, meta: { requiresAuth: true } },
 { path: '/tasks/create', name: 'task-create', component: CreateTaskView, meta: { requiresAuth: true } },
 { path: '/tasks/:id/edit', name: 'task-edit', component: EditTaskView, meta: { requiresAuth: true } }
]
const router = createRouter({
 history: createWebHistory(),
 routes
})
router.beforeEach((to) => {
 const token = localStorage.getItem('access_token')
 if (to.meta.requiresAuth && !token) return { name: 'login' }
 if ((to.name === 'login' || to.name === 'register') && token) {
 return { name: 'dashboard' }
 }
})

