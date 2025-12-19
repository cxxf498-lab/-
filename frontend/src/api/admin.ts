import request from '@/utils/request'
import type { ApiResponse } from '@/utils/request'

/**
 * 管理员登录参数
 */
export interface AdminLoginParams {
  username: string
  password: string
}

/**
 * 管理员信息
 */
export interface Admin {
  id: number
  username: string
  nickname?: string
}

/**
 * 管理员登录响应
 */
export interface AdminAuthResponse {
  token: string
  admin: Admin
}

/**
 * 管理员登录
 */
export const adminLogin = (data: AdminLoginParams) => {
  return request.post<ApiResponse<AdminAuthResponse>>('/api/admin/login', data)
}

/**
 * 获取当前管理员信息
 */
export const getAdminInfo = () => {
  return request.get<ApiResponse<Admin>>('/api/admin/me')
}

/**
 * 用户信息
 */
export interface User {
  id: number
  email: string | null
  phone: string | null
  nickname: string | null
  status: number
  createdAt: string
}

/**
 * 用户详情
 */
export interface UserDetail extends User {
  avatar: string | null
  updatedAt: string
}

/**
 * 用户列表查询参数
 */
export interface UserQueryParams {
  page?: number
  pageSize?: number
  status?: number
}

/**
 * 用户列表响应
 */
export interface UserListResponse {
  users: User[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

/**
 * 用户统计
 */
export interface UserStatistics {
  totalUsers: number
  activeUsers: number
  disabledUsers: number
}

/**
 * 获取用户统计
 */
export const getUserStatistics = () => {
  return request.get<ApiResponse<UserStatistics>>('/api/admin/users/statistics')
}

/**
 * 获取用户列表
 */
export const getUsers = (params?: UserQueryParams) => {
  return request.get<ApiResponse<UserListResponse>>('/api/admin/users', { params })
}

/**
 * 获取用户详情
 */
export const getUserById = (id: number) => {
  return request.get<ApiResponse<UserDetail>>(`/api/admin/users/${id}`)
}

/**
 * 更新用户状态
 */
export const updateUserStatus = (id: number, status: number) => {
  return request.patch<ApiResponse<void>>(`/api/admin/users/${id}/status`, { status })
}

/**
 * 删除用户
 */
export const deleteUser = (id: number) => {
  return request.delete<ApiResponse<void>>(`/api/admin/users/${id}`)
}

/**
 * 全局概览统计
 */
export interface OverviewStatistics {
  totalRecords: number
  totalIncome: number
  totalExpense: number
  totalUsers: number
  balance: number
}

/**
 * 分类统计
 */
export interface CategoryStatistics {
  categoryId: number
  categoryName: string
  type: string
  totalAmount: number
  recordCount: number
  percentage: number
}

/**
 * 每日趋势数据
 */
export interface DailyTrendData {
  date: string
  income: number
  expense: number
  recordCount: number
  balance: number
}

/**
 * 获取全局概览统计
 */
export const getOverviewStatistics = () => {
  return request.get<ApiResponse<OverviewStatistics>>('/api/admin/statistics/overview')
}

/**
 * 获取分类统计
 */
export const getCategoryStatistics = () => {
  return request.get<ApiResponse<CategoryStatistics[]>>('/api/admin/statistics/categories')
}

/**
 * 获取每日趋势
 */
export const getDailyTrend = (days: number = 7) => {
  return request.get<ApiResponse<DailyTrendData[]>>('/api/admin/statistics/daily', {
    params: { days }
  })
}

/**
 * 更新个人资料参数
 */
export interface UpdateProfileParams {
  nickname?: string
}

/**
 * 修改密码参数
 */
export interface ChangePasswordParams {
  oldPassword: string
  newPassword: string
}

/**
 * 更新管理员个人资料
 */
export const updateAdminProfile = (data: UpdateProfileParams) => {
  return request.patch<ApiResponse<Admin>>('/api/admin/profile', data)
}

/**
 * 修改管理员密码
 */
export const changeAdminPassword = (data: ChangePasswordParams) => {
  return request.post<ApiResponse<void>>('/api/admin/change-password', data)
}
