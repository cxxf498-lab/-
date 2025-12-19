import axios, { AxiosError } from 'axios'
import type { AxiosInstance, AxiosResponse } from 'axios'
import { showToast } from 'vant'
import { useAuthStore } from '@/stores'

/**
 * API 响应数据结构
 */
export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
}

/**
 * 创建 Axios 实例
 */
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * 请求拦截器
 */
request.interceptors.request.use(
  (config: any) => {
    // 添加 JWT Token
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error: AxiosError) => {
    console.error('Request Error:', error)
    return Promise.reject(error)
  }
)

/**
 * 响应拦截器
 */
request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const res = response.data

    // 请求成功
    if (res.success === true || response.status === 200 || response.status === 201) {
      return response
    }

    // 业务错误
    showToast({
      message: res.message || 'Error',
      type: 'fail',
    })
    return Promise.reject(new Error(res.message || 'Error'))
  },
  (error: AxiosError<ApiResponse>) => {
    console.error('Response Error:', error)

    // 处理 HTTP 错误
    if (error.response) {
      const { status, data } = error.response

      switch (status) {
        case 401:
          // 未授权，清除登录状态
          const authStore = useAuthStore()
          authStore.clearAuth()
          showToast({
            message: '登录已过期，请重新登录',
            type: 'fail',
          })
          // 跳转到登录页
          window.location.href = '/login'
          break
        case 403:
          showToast({
            message: '没有权限访问',
            type: 'fail',
          })
          break
        case 404:
          showToast({
            message: '请求的资源不存在',
            type: 'fail',
          })
          break
        case 500:
          showToast({
            message: data?.message || '服务器错误',
            type: 'fail',
          })
          break
        default:
          showToast({
            message: data?.message || `请求失败 (${status})`,
            type: 'fail',
          })
      }
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      showToast({
        message: '网络连接失败，请检查网络',
        type: 'fail',
      })
    } else {
      // 其他错误
      showToast({
        message: error.message || '请求失败',
        type: 'fail',
      })
    }

    return Promise.reject(error)
  }
)

export default request
