<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useRecordStore, useCategoryStore } from '@/stores'
import { recordApi, categoryApi } from '@/api'
import type { Record as RecordItem } from '@/api/record'

const router = useRouter()
const recordStore = useRecordStore()
const categoryStore = useCategoryStore()

// 加载状态
const loading = ref(false)
const refreshing = ref(false)

// 当前激活的 tab (用于底部导航)
const activeTab = ref('records')

// 月份选择器
const showMonthPicker = ref(false)

/**
 * 格式化月份显示
 */
const currentMonthText = computed(() => {
  const date = new Date(recordStore.currentMonth + '-01')
  return `${date.getFullYear()}年${date.getMonth() + 1}月`
})

/**
 * 按日期分组的账目记录
 */
const groupedRecords = computed(() => {
  const groups: Record<string, RecordItem[]> = {}

  recordStore.currentMonthRecords.forEach(record => {
    const dateStr = record.date?.split('T')[0] // 获取日期部分 YYYY-MM-DD
    if (!dateStr) return

    if (!groups[dateStr]) {
      groups[dateStr] = []
    }
    groups[dateStr].push(record)
  })

  // 按日期降序排序
  return Object.keys(groups)
    .sort((a, b) => b.localeCompare(a))
    .map(date => ({
      date,
      records: groups[date]
    }))
})

/**
 * 格式化日期显示
 */
const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const weekDay = weekDays[date.getDay()]

  return `${month}月${day}日 ${weekDay}`
}

/**
 * 获取分类名称
 */
const getCategoryName = (categoryId: number) => {
  const category = categoryStore.getCategoryById(categoryId)
  return category?.name || '未知分类'
}

/**
 * 格式化金额显示
 */
const formatAmount = (amount: number, type: 'income' | 'expense') => {
  const prefix = type === 'income' ? '+' : '-'
  return `${prefix}¥${amount.toFixed(2)}`
}

/**
 * 加载账目数据
 */
const loadRecords = async () => {
  try {
    loading.value = true
    const [recordsRes, categoriesRes] = await Promise.all([
      recordApi.getRecords({
        startDate: recordStore.currentMonth + '-01',
        endDate: recordStore.currentMonth + '-31'
      }),
      categoryApi.getCategories()
    ])

    recordStore.setRecords(recordsRes.data.data.records || [])
    categoryStore.setCategories(categoriesRes.data.data || [])
  } catch (error) {
    console.error('Load records error:', error)
    showToast({
      message: '加载失败，请重试',
      type: 'fail'
    })
  } finally {
    loading.value = false
  }
}

/**
 * 下拉刷新
 */
const onRefresh = async () => {
  refreshing.value = true
  await loadRecords()
  refreshing.value = false
  showToast({
    message: '刷新成功',
    type: 'success'
  })
}

/**
 * 月份选择确认
 */
const onMonthConfirm = (value: Date) => {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, '0')
  recordStore.setCurrentMonth(`${year}-${month}`)
  showMonthPicker.value = false
  loadRecords()
}

/**
 * 点击账目进入编辑页
 */
const handleRecordClick = (record: RecordItem) => {
  router.push({
    name: 'EditRecord',
    params: { id: record.id }
  })
}

/**
 * 底部导航切换
 */
const onTabChange = (name: string) => {
  if (name === 'add') {
    router.push({ name: 'AddRecord' })
  } else if (name === 'profile') {
    router.push({ name: 'Profile' })
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadRecords()
})
</script>

<template>
  <div class="records-page">
    <!-- 顶部导航栏 -->
    <van-nav-bar title="记账簿" fixed placeholder>
      <template #right>
        <van-button
          size="small"
          type="primary"
          round
          @click="showMonthPicker = true"
        >
          {{ currentMonthText }}
        </van-button>
      </template>
    </van-nav-bar>

    <!-- 下拉刷新 -->
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <!-- 月度统计卡片 -->
      <div class="stats-card">
        <div class="stat-item">
          <div class="stat-label">总收入</div>
          <div class="stat-value income">¥{{ recordStore.totalIncome.toFixed(2) }}</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-label">总支出</div>
          <div class="stat-value expense">¥{{ recordStore.totalExpense.toFixed(2) }}</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-label">结余</div>
          <div class="stat-value" :class="recordStore.balance >= 0 ? 'income' : 'expense'">
            ¥{{ recordStore.balance.toFixed(2) }}
          </div>
        </div>
      </div>

      <!-- 账目列表 -->
      <div class="records-list">
        <van-loading v-if="loading" class="loading" type="spinner">加载中...</van-loading>

        <van-empty v-else-if="groupedRecords.length === 0" description="暂无账目记录">
          <van-button
            round
            type="primary"
            @click="router.push({ name: 'AddRecord' })"
          >
            添加第一笔账目
          </van-button>
        </van-empty>

        <div v-else>
          <div
            v-for="group in groupedRecords"
            :key="group.date"
            class="record-group"
          >
            <!-- 日期标题 -->
            <div class="date-header">{{ formatDate(group.date) }}</div>

            <!-- 账目列表 -->
            <van-cell-group inset>
              <van-cell
                v-for="record in group.records"
                :key="record.id"
                :title="getCategoryName(record.categoryId)"
                :label="record.remark"
                :value="formatAmount(record.amount, record.type)"
                :value-class="record.type === 'income' ? 'income-text' : 'expense-text'"
                is-link
                @click="handleRecordClick(record)"
              />
            </van-cell-group>
          </div>
        </div>
      </div>
    </van-pull-refresh>

    <!-- 月份选择器 -->
    <van-popup v-model:show="showMonthPicker" position="bottom">
      <van-date-picker
        title="选择月份"
        :min-date="new Date(2020, 0, 1)"
        :max-date="new Date(2030, 11, 31)"
        :columns-type="['year', 'month']"
        @confirm="onMonthConfirm"
        @cancel="showMonthPicker = false"
      />
    </van-popup>

    <!-- 底部导航栏 -->
    <van-tabbar v-model="activeTab" fixed placeholder @change="onTabChange">
      <van-tabbar-item name="records" icon="bill-o">账目</van-tabbar-item>
      <van-tabbar-item name="add" icon="add-o">记账</van-tabbar-item>
      <van-tabbar-item name="profile" icon="user-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<style scoped>
.records-page {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 50px;
}

/* 统计卡片 */
.stats-card {
  margin: 16px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
}

/* 账目列表 */
.records-list {
  min-height: 400px;
}

.loading {
  padding: 40px 0;
  text-align: center;
}

.record-group {
  margin-bottom: 16px;
}

.date-header {
  padding: 12px 16px;
  font-size: 14px;
  color: #646566;
  font-weight: 500;
}

.income-text {
  color: #07c160;
  font-weight: 500;
}

.expense-text {
  color: #ee0a24;
  font-weight: 500;
}

:deep(.van-cell-group) {
  margin: 0 16px;
}

:deep(.van-cell__title) {
  font-weight: 500;
}

:deep(.van-cell__label) {
  margin-top: 4px;
  color: #969799;
  font-size: 12px;
}
</style>
