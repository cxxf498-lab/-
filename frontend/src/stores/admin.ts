import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Admin } from '@/api/admin'

/**
 * 管理员状态管理 Store
 */
export const useAdminStore = defineStore('admin', () => {
  // State
  const token = ref<string>(localStorage.getItem('admin_token') || '')
  const adminInfo = ref<Admin | null>(null)

  // Actions
  /**
   * 设置管理员认证信息
   */
  const setAuth = (newToken: string, admin: Admin) => {
    token.value = newToken
    adminInfo.value = admin
    localStorage.setItem('admin_token', newToken)
  }

  /**
   * 清除管理员认证信息
   */
  const clearAuth = () => {
    token.value = ''
    adminInfo.value = null
    localStorage.removeItem('admin_token')
  }

  /**
   * 设置管理员信息
   */
  const setAdminInfo = (admin: Admin) => {
    adminInfo.value = admin
  }

  return {
    // State
    token,
    adminInfo,
    // Actions
    setAuth,
    clearAuth,
    setAdminInfo
  }
})
