import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { RecordType } from './record'

/**
 * 分类接口
 */
interface Category {
  id: number
  name: string
  type: RecordType
  icon?: string
  isSystem: boolean
}

/**
 * 分类状态管理 Store
 */
export const useCategoryStore = defineStore('category', () => {
  // State
  const categories = ref<Category[]>([])
  const loading = ref<boolean>(false)

  // Getters
  /**
   * 收入分类列表
   */
  const incomeCategories = computed(() => {
    return categories.value.filter(cat => cat.type === 'income')
  })

  /**
   * 支出分类列表
   */
  const expenseCategories = computed(() => {
    return categories.value.filter(cat => cat.type === 'expense')
  })

  /**
   * 根据 ID 获取分类
   */
  const getCategoryById = (id: number) => {
    return categories.value.find(cat => cat.id === id)
  }

  // Actions
  /**
   * 设置分类列表
   */
  const setCategories = (newCategories: Category[]) => {
    categories.value = newCategories
  }

  /**
   * 添加分类
   */
  const addCategory = (category: Category) => {
    categories.value.push(category)
  }

  /**
   * 更新分类
   */
  const updateCategory = (id: number, updatedCategory: Partial<Category>) => {
    const index = categories.value.findIndex(cat => cat.id === id)
    if (index !== -1) {
      categories.value[index] = { ...categories.value[index], ...updatedCategory } as Category
    }
  }

  /**
   * 删除分类
   */
  const deleteCategory = (id: number) => {
    const index = categories.value.findIndex(cat => cat.id === id)
    if (index !== -1) {
      categories.value.splice(index, 1)
    }
  }

  /**
   * 设置加载状态
   */
  const setLoading = (status: boolean) => {
    loading.value = status
  }

  return {
    // State
    categories,
    loading,
    // Getters
    incomeCategories,
    expenseCategories,
    getCategoryById,
    // Actions
    setCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    setLoading
  }
})
