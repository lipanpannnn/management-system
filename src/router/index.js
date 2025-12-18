import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/element-demo',
    name: 'element-demo',
    component: () => import('../views/ElementDemo1.vue')
  },
  {
    path: '/user-manage',
    name: 'user-manage',
    component: () => import('../views/UserManage.vue')
  },
  // 添加角色管理路由
  {
    path: '/role-manage',
    name: 'role-manage',
    component: () => import('../views/RoleIndex.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
