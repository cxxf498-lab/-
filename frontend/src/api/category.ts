import request from '@/utils/request'
import type { ApiResponse } from '@/utils/request'
import type { RecordType } from './record'

/**
 * 分类
 */
export interface Category {
  id: number
  name: string
  type: RecordType
  icon?: string
  isSystem: boolean
  createdAt: string
  updatedAt: string
}

/**
 * 创建分类参数
 */
export interface CreateCategoryParams {
  name: string
  type: RecordType
  icon?: string
}

/**
 * 更新分类参数
 */
export interface UpdateCategoryParams extends Partial<CreateCategoryParams> {}

/**
 * 获取分类列表
 */
export const getCategories = (type?: RecordType) => {
  return request.get<ApiResponse<Category[]>>('/api/categories', {
    params: { type }
  })
}

/**
 * 获取单个分类
 */
export const getCategoryById = (id: number) => {
  return request.get<ApiResponse<Category>>(`/api/categories/${id}`)
}

/**
 * 创建分类
 */
export const createCategory = (data: CreateCategoryParams) => {
  return request.post<ApiResponse<Category>>('/api/categories', data)
}

/**
 * 更新分类
 */
export const updateCategory = (id: number, data: UpdateCategoryParams) => {
  return request.put<ApiResponse<Category>>(`/api/categories/${id}`, data)
}

/**
 * 删除分类
 */
export const deleteCategory = (id: number) => {
  return request.delete<ApiResponse<void>>(`/api/categories/${id}`)
}
