import request from '@/utils/request'
import type { ApiResponse } from '@/utils/request'

/**
 * 用户注册参数
 */
export interface RegisterParams {
  username: string
  email: string
  password: string
}

/**
 * 用户登录参数
 */
export interface LoginParams {
  email: string
  password: string
}

/**
 * 登录响应数据
 */
export interface LoginResponse {
  token: string
  user: {
    id: number
    username: string
    email: string
  }
}

/**
 * 用户注册
 */
export const register = (data: RegisterParams) => {
  return request.post<ApiResponse<LoginResponse>>('/api/auth/register', data)
}

/**
 * 用户登录
 */
export const login = (data: LoginParams) => {
  return request.post<ApiResponse<LoginResponse>>('/api/auth/login', data)
}

/**
 * 获取当前用户信息
 */
export const getCurrentUser = () => {
  return request.get<ApiResponse<LoginResponse['user']>>('/api/auth/me')
}
