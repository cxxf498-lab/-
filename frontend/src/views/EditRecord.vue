<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { showToast, showConfirmDialog } from 'vant'
import { useCategoryStore } from '@/stores'
import { recordApi, categoryApi } from '@/api'
import type { RecordType } from '@/api/record'

const router = useRouter()
const route = useRoute()
const categoryStore = useCategoryStore()

// 账目 ID
const recordId = ref<number>(Number(route.params.id))

// 表单数据
const formData = ref({
  type: 'expense' as RecordType,
  amount: '',
  categoryId: undefined as number | undefined,
  date: new Date(),
  remark: ''
})

// UI 状态
const loading = ref(false)
const loadingData = ref(false)
const showCategoryPicker = ref(false)
const showDatePicker = ref(false)

/**
 * 当前类型的分类列表
 */
const currentCategories = computed(() => {
  return formData.value.type === 'income'
    ? categoryStore.incomeCategories
    : categoryStore.expenseCategories
})

/**
 * 分类选择器数据
 */
const categoryColumns = computed(() => {
  return currentCategories.value.map(cat => ({
    text: cat.name,
    value: cat.id
  }))
})

/**
 * 选中的分类名称
 */
const selectedCategoryName = computed(() => {
  if (!formData.value.categoryId) return '请选择分类'
  const category = categoryStore.getCategoryById(formData.value.categoryId)
  return category?.name || '请选择分类'
})

/**
 * 格式化日期显示
 */
const formattedDate = computed(() => {
  const date = formData.value.date
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

/**
 * 切换账目类型
 */
const onTypeChange = (type: RecordType) => {
  formData.value.type = type
  // 切换类型后清空分类选择
  formData.value.categoryId = undefined
}

/**
 * 确认选择分类
 */
const onCategoryConfirm = ({ selectedOptions }: any) => {
  formData.value.categoryId = selectedOptions[0].value
  showCategoryPicker.value = false
}

/**
 * 确认选择日期
 */
const onDateConfirm = (value: Date) => {
  formData.value.date = value
  showDatePicker.value = false
}

/**
 * 加载账目数据
 */
const loadRecord = async () => {
  try {
    loadingData.value = true
    const response = await recordApi.getRecordById(recordId.value)
    const record = response.data.data

    formData.value = {
      type: record.type,
      amount: String(record.amount),
      categoryId: record.categoryId,
      date: new Date(record.date),
      remark: record.remark || ''
    }
  } catch (error) {
    console.error('Load record error:', error)
    showToast({
      message: '加载失败',
      type: 'fail'
    })
    router.back()
  } finally {
    loadingData.value = false
  }
}

/**
 * 提交表单
 */
const onSubmit = async () => {
  // 表单验证
  if (!formData.value.amount || parseFloat(formData.value.amount) <= 0) {
    showToast('请输入有效金额')
    return
  }
  if (!formData.value.categoryId) {
    showToast('请选择分类')
    return
  }

  try {
    loading.value = true

    // 格式化日期为 ISO 字符串
    const dateStr = formattedDate.value

    await recordApi.updateRecord(recordId.value, {
      type: formData.value.type,
      amount: parseFloat(formData.value.amount),
      categoryId: formData.value.categoryId,
      date: dateStr,
      remark: formData.value.remark || undefined
    })

    showToast({
      message: '更新成功',
      type: 'success'
    })

    // 返回列表页
    router.back()
  } catch (error) {
    console.error('Update record error:', error)
    showToast({
      message: '更新失败，请重试',
      type: 'fail'
    })
  } finally {
    loading.value = false
  }
}

/**
 * 删除账目
 */
const onDelete = async () => {
  try {
    await showConfirmDialog({
      title: '确认删除',
      message: '确定要删除这条账目吗？'
    })

    loading.value = true
    await recordApi.deleteRecord(recordId.value)

    showToast({
      message: '删除成功',
      type: 'success'
    })

    router.back()
  } catch (error: any) {
    if (error !== 'cancel') {
      console.error('Delete record error:', error)
      showToast({
        message: '删除失败，请重试',
        type: 'fail'
      })
    }
  } finally {
    loading.value = false
  }
}

/**
 * 返回
 */
const goBack = () => {
  router.back()
}

// 加载数据
onMounted(async () => {
  // 并行加载分类和账目数据
  const promises = []

  if (categoryStore.categories.length === 0) {
    promises.push(
      categoryApi.getCategories().then(response => {
        categoryStore.setCategories(response.data.data)
      })
    )
  }

  promises.push(loadRecord())

  try {
    await Promise.all(promises)
  } catch (error) {
    console.error('Load data error:', error)
  }
})
</script>

<template>
  <div class="edit-record-page">
    <!-- 顶部导航 -->
    <van-nav-bar
      title="编辑账目"
      left-text="取消"
      left-arrow
      @click-left="goBack"
      fixed
      placeholder
    >
      <template #right>
        <van-button
          type="danger"
          size="small"
          plain
          :loading="loading"
          @click="onDelete"
        >
          删除
        </van-button>
      </template>
    </van-nav-bar>

    <van-loading v-if="loadingData" class="loading" type="spinner">加载中...</van-loading>

    <div v-else class="content">
      <!-- 类型切换 -->
      <div class="type-tabs">
        <div
          class="type-tab"
          :class="{ active: formData.type === 'expense' }"
          @click="onTypeChange('expense')"
        >
          <span>支出</span>
        </div>
        <div
          class="type-tab"
          :class="{ active: formData.type === 'income' }"
          @click="onTypeChange('income')"
        >
          <span>收入</span>
        </div>
      </div>

      <!-- 金额输入 -->
      <div class="amount-section">
        <div class="amount-label">金额</div>
        <div class="amount-input-wrapper">
          <span class="currency">¥</span>
          <input
            v-model="formData.amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            class="amount-input"
          />
        </div>
      </div>

      <!-- 表单字段 -->
      <van-cell-group inset class="form-group">
        <van-cell
          title="分类"
          :value="selectedCategoryName"
          is-link
          @click="showCategoryPicker = true"
        />
        <van-cell
          title="日期"
          :value="formattedDate"
          is-link
          @click="showDatePicker = true"
        />
        <van-field
          v-model="formData.remark"
          label="备注"
          placeholder="添加备注（可选）"
          maxlength="100"
          show-word-limit
        />
      </van-cell-group>

      <!-- 提交按钮 -->
      <div class="submit-button">
        <van-button
          type="primary"
          size="large"
          round
          :loading="loading"
          @click="onSubmit"
        >
          保存
        </van-button>
      </div>
    </div>

    <!-- 分类选择器 -->
    <van-popup v-model:show="showCategoryPicker" position="bottom">
      <van-picker
        :columns="categoryColumns"
        @confirm="onCategoryConfirm"
        @cancel="showCategoryPicker = false"
      />
    </van-popup>

    <!-- 日期选择器 -->
    <van-popup v-model:show="showDatePicker" position="bottom">
      <van-date-picker
        title="选择日期"
        :min-date="new Date(2020, 0, 1)"
        :max-date="new Date(2030, 11, 31)"
        @confirm="onDateConfirm"
        @cancel="showDatePicker = false"
      />
    </van-popup>
  </div>
</template>

<style scoped>
.edit-record-page {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.loading {
  padding: 100px 0;
  text-align: center;
}

.content {
  padding-bottom: 20px;
}

/* 类型切换 */
.type-tabs {
  display: flex;
  background: white;
  padding: 16px;
  gap: 12px;
}

.type-tab {
  flex: 1;
  padding: 12px;
  text-align: center;
  border-radius: 8px;
  background: #f7f8fa;
  color: #646566;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.type-tab.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

/* 金额输入 */
.amount-section {
  background: white;
  padding: 30px 16px;
  text-align: center;
  margin-top: 12px;
}

.amount-label {
  font-size: 14px;
  color: #969799;
  margin-bottom: 12px;
}

.amount-input-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.currency {
  font-size: 32px;
  color: #323233;
  font-weight: bold;
}

.amount-input {
  border: none;
  outline: none;
  font-size: 48px;
  font-weight: bold;
  color: #323233;
  width: 300px;
  text-align: left;
  background: transparent;
}

.amount-input::placeholder {
  color: #dcdee0;
}

/* 表单 */
.form-group {
  margin-top: 12px;
}

/* 提交按钮 */
.submit-button {
  margin: 24px 16px;
}

:deep(.van-cell__title) {
  font-weight: 500;
}
</style>
