import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Record, RecordType } from '@/api/record'

export type { RecordType }

/**
 * 账目记录状态管理 Store
 */
export const useRecordStore = defineStore('record', () => {
  // State
  const records = ref<Record[]>([])
  const loading = ref<boolean>(false)
  const currentMonth = ref<string>(new Date().toISOString().slice(0, 7)) // YYYY-MM

  // Getters
  /**
   * 当前月份的所有记录
   */
  const currentMonthRecords = computed(() => {
    return records.value.filter(record =>
      record.date.startsWith(currentMonth.value)
    )
  })

  /**
   * 当前月份总收入
   */
  const totalIncome = computed(() => {
    return currentMonthRecords.value
      .filter(record => record.type === 'income')
      .reduce((sum, record) => sum + record.amount, 0)
  })

  /**
   * 当前月份总支出
   */
  const totalExpense = computed(() => {
    return currentMonthRecords.value
      .filter(record => record.type === 'expense')
      .reduce((sum, record) => sum + record.amount, 0)
  })

  /**
   * 当前月份结余
   */
  const balance = computed(() => totalIncome.value - totalExpense.value)

  // Actions
  /**
   * 设置记录列表
   */
  const setRecords = (newRecords: Record[]) => {
    records.value = newRecords
  }

  /**
   * 添加记录
   */
  const addRecord = (record: Record) => {
    records.value.unshift(record)
  }

  /**
   * 更新记录
   */
  const updateRecord = (id: number, updatedRecord: Partial<Record>) => {
    const index = records.value.findIndex(r => r.id === id)
    if (index !== -1) {
      records.value[index] = { ...records.value[index], ...updatedRecord } as Record
    }
  }

  /**
   * 删除记录
   */
  const deleteRecord = (id: number) => {
    const index = records.value.findIndex(r => r.id === id)
    if (index !== -1) {
      records.value.splice(index, 1)
    }
  }

  /**
   * 设置当前月份
   */
  const setCurrentMonth = (month: string) => {
    currentMonth.value = month
  }

  /**
   * 设置加载状态
   */
  const setLoading = (status: boolean) => {
    loading.value = status
  }

  return {
    // State
    records,
    loading,
    currentMonth,
    // Getters
    currentMonthRecords,
    totalIncome,
    totalExpense,
    balance,
    // Actions
    setRecords,
    addRecord,
    updateRecord,
    deleteRecord,
    setCurrentMonth,
    setLoading
  }
})
