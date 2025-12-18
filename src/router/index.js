import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')  // ✅ 改为 ../views/
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')  // ✅ 改为 ../views/
  },
  {
    path: '/element-demo',
    name: 'element-demo',
    component: () => import('../views/ElementDemo1.vue')  // ✅ 改为 ../views/
  },
  {
    path: '/user-manage',
    name: 'user-manage',
    component: () => import('../views/UserManage.vue')  // ✅ 改为 ../views/
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
