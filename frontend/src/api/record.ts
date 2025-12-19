import request from '@/utils/request'
import type { ApiResponse } from '@/utils/request'

/**
 * 账目记录类型
 */
export type RecordType = 'income' | 'expense'

/**
 * 账目记录
 */
export interface Record {
  id: number
  type: RecordType
  amount: number
  categoryId: number
  date: string
  remark?: string
  createdAt: string
  updatedAt: string
}

/**
 * 创建账目参数
 */
export interface CreateRecordParams {
  type: RecordType
  amount: number
  categoryId: number
  date: string
  remark?: string
}

/**
 * 更新账目参数
 */
export interface UpdateRecordParams extends Partial<CreateRecordParams> {}

/**
 * 查询账目参数
 */
export interface QueryRecordParams {
  type?: RecordType
  categoryId?: number
  startDate?: string
  endDate?: string
  page?: number
  limit?: number
}

/**
 * 获取账目列表
 */
export const getRecords = (params?: QueryRecordParams) => {
  return request.get<ApiResponse<Record[]>>('/api/records', { params })
}

/**
 * 获取单条账目
 */
export const getRecordById = (id: number) => {
  return request.get<ApiResponse<Record>>(`/api/records/${id}`)
}

/**
 * 创建账目
 */
export const createRecord = (data: CreateRecordParams) => {
  return request.post<ApiResponse<Record>>('/api/records', data)
}

/**
 * 更新账目
 */
export const updateRecord = (id: number, data: UpdateRecordParams) => {
  return request.put<ApiResponse<Record>>(`/api/records/${id}`, data)
}

/**
 * 删除账目
 */
export const deleteRecord = (id: number) => {
  return request.delete<ApiResponse<void>>(`/api/records/${id}`)
}

/**
 * 获取月度统计
 */
export const getMonthlyStats = (month: string) => {
  return request.get<ApiResponse<{
    totalIncome: number
    totalExpense: number
    balance: number
  }>>('/api/records/stats/monthly', { params: { month } })
}
