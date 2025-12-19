import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore, useAdminStore } from '@/stores'

/**
 * 路由配置
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/records'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/records',
    name: 'Records',
    component: () => import('@/views/Records.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/record/add',
    name: 'AddRecord',
    component: () => import('@/views/AddRecord.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/record/edit/:id',
    name: 'EditRecord',
    component: () => import('@/views/EditRecord.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/Profile.vue'),
    meta: { requiresAuth: true }
  },
  // 管理后台路由
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/admin/AdminLogin.vue'),
    meta: { requiresAuth: false, isAdmin: true }
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: () => import('@/views/admin/AdminDashboard.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },
  {
    path: '/admin/users',
    name: 'AdminUsers',
    component: () => import('@/views/admin/UserManagement.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },
  {
    path: '/admin/statistics',
    name: 'AdminStatistics',
    component: () => import('@/views/admin/Statistics.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  },
  {
    path: '/admin/settings',
    name: 'AdminSettings',
    component: () => import('@/views/admin/Settings.vue'),
    meta: { requiresAuth: true, isAdmin: true }
  }
]

/**
 * 创建路由实例
 */
const router = createRouter({
  history: createWebHistory(),
  routes
})

/**
 * 路由守卫：检查登录状态
 */
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const adminStore = useAdminStore()

  const isAdminRoute = to.meta.isAdmin === true
  const requiresAuth = to.meta.requiresAuth === true

  // 管理后台路由处理
  if (isAdminRoute) {
    if (requiresAuth && !adminStore.token) {
      // 管理后台需要登录但未登录
      next({ name: 'AdminLogin' })
    } else if (to.name === 'AdminLogin' && adminStore.token) {
      // 已登录管理员访问登录页，跳转到管理后台首页
      next({ name: 'AdminDashboard' })
    } else {
      next()
    }
  }
  // 普通用户路由处理
  else {
    if (requiresAuth && !authStore.isAuthenticated) {
      // 需要登录但未登录
      next({ name: 'Login' })
    } else if ((to.name === 'Login' || to.name === 'Register') && authStore.isAuthenticated) {
      // 已登录用户访问登录/注册页，跳转到首页
      next({ name: 'Records' })
    } else {
      next()
    }
  }
})

export default router
