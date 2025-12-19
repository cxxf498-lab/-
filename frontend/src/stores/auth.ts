import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * 用户信息接口
 */
interface User {
  id: number
  username: string
  email: string
}

/**
 * 认证状态管理 Store
 */
export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<User | null>(null)
  const isAuthenticated = ref<boolean>(!!token.value)

  // Actions
  /**
   * 设置用户认证信息
   */
  const setAuth = (newToken: string, userData: User) => {
    token.value = newToken
    user.value = userData
    isAuthenticated.value = true
    localStorage.setItem('token', newToken)
  }

  /**
   * 清除用户认证信息（退出登录）
   */
  const clearAuth = () => {
    token.value = null
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
  }

  /**
   * 从 localStorage 恢复认证状态
   */
  const restoreAuth = () => {
    const savedToken = localStorage.getItem('token')
    if (savedToken) {
      token.value = savedToken
      isAuthenticated.value = true
      // TODO: 验证 token 有效性，并获取用户信息
    }
  }

  return {
    // State
    token,
    user,
    isAuthenticated,
    // Actions
    setAuth,
    clearAuth,
    restoreAuth
  }
})
