<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'
import {
  getOverviewStatistics,
  getCategoryStatistics,
  getDailyTrend,
  type OverviewStatistics,
  type CategoryStatistics,
  type DailyTrendData
} from '@/api/admin'

// 概览数据
const overview = ref<OverviewStatistics>({
  totalRecords: 0,
  totalIncome: 0,
  totalExpense: 0,
  totalUsers: 0,
  balance: 0
})

// 分类数据
const categories = ref<CategoryStatistics[]>([])

// 每日趋势数据
const dailyTrend = ref<DailyTrendData[]>([])

// 选择的天数
const selectedDays = ref(7)
const showDaysPicker = ref(false)
const daysOptions = [
  { text: '最近 7 天', value: 7 },
  { text: '最近 14 天', value: 14 },
  { text: '最近 30 天', value: 30 }
]

// 加载状态
const loading = ref(false)

/**
 * 加载所有数据
 */
const loadAllData = async () => {
  loading.value = true
  try {
    await Promise.all([
      loadOverview(),
      loadCategories(),
      loadDailyTrend()
    ])
  } catch (error) {
    showToast({ message: '加载数据失败', type: 'fail' })
  } finally {
    loading.value = false
  }
}

/**
 * 加载概览数据
 */
const loadOverview = async () => {
  try {
    const response = await getOverviewStatistics()
    overview.value = response.data.data
  } catch (error) {
    throw error
  }
}

/**
 * 加载分类统计
 */
const loadCategories = async () => {
  try {
    const response = await getCategoryStatistics()
    categories.value = response.data.data
  } catch (error) {
    throw error
  }
}

/**
 * 加载每日趋势
 */
const loadDailyTrend = async () => {
  try {
    const response = await getDailyTrend(selectedDays.value)
    dailyTrend.value = response.data.data
  } catch (error) {
    throw error
  }
}

/**
 * 天数选择确认
 */
const onDaysConfirm = async ({ value }: { value: number }) => {
  selectedDays.value = value
  showDaysPicker.value = false
  await loadDailyTrend()
}

/**
 * 格式化金额
 */
const formatAmount = (amount: number) => {
  return amount.toFixed(2)
}

/**
 * 格式化日期
 */
const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

/**
 * 获取分类类型标签
 */
const getTypeTag = (type: string) => {
  return type === 'income' ? '收入' : '支出'
}

/**
 * 获取分类类型颜色
 */
const getTypeColor = (type: string) => {
  return type === 'income' ? '#07c160' : '#ee0a24'
}

// 页面加载时获取数据
onMounted(() => {
  loadAllData()
})
</script>

<template>
  <div class="statistics-page">
    <!-- 顶部导航栏 -->
    <van-nav-bar
      title="数据统计"
      left-arrow
      fixed
      placeholder
      @click-left="$router.back()"
    />

    <!-- 加载状态 -->
    <van-loading v-if="loading" class="loading-spinner" vertical>
      加载中...
    </van-loading>

    <!-- 内容区域 -->
    <div v-else class="content">
      <!-- 概览统计 -->
      <div class="section">
        <div class="section-title">📊 全局概览</div>
        <div class="overview-cards">
          <van-row gutter="12">
            <van-col span="12">
              <div class="overview-card">
                <div class="card-label">总记录数</div>
                <div class="card-value">{{ overview.totalRecords }}</div>
              </div>
            </van-col>
            <van-col span="12">
              <div class="overview-card">
                <div class="card-label">总用户数</div>
                <div class="card-value">{{ overview.totalUsers }}</div>
              </div>
            </van-col>
            <van-col span="12">
              <div class="overview-card income">
                <div class="card-label">总收入</div>
                <div class="card-value">¥{{ formatAmount(overview.totalIncome) }}</div>
              </div>
            </van-col>
            <van-col span="12">
              <div class="overview-card expense">
                <div class="card-label">总支出</div>
                <div class="card-value">¥{{ formatAmount(overview.totalExpense) }}</div>
              </div>
            </van-col>
            <van-col span="24">
              <div class="overview-card balance">
                <div class="card-label">总余额</div>
                <div class="card-value">¥{{ formatAmount(overview.balance) }}</div>
              </div>
            </van-col>
          </van-row>
        </div>
      </div>

      <!-- 分类统计 -->
      <div class="section">
        <div class="section-title">📁 分类统计（Top 10）</div>
        <div class="category-list">
          <div
            v-for="category in categories.slice(0, 10)"
            :key="category.categoryId"
            class="category-item"
          >
            <div class="category-info">
              <div class="category-name">
                {{ category.categoryName }}
                <van-tag
                  :color="getTypeColor(category.type)"
                  size="small"
                  style="margin-left: 8px"
                >
                  {{ getTypeTag(category.type) }}
                </van-tag>
              </div>
              <div class="category-stats">
                <span class="amount">¥{{ formatAmount(category.totalAmount) }}</span>
                <span class="count">{{ category.recordCount }} 笔</span>
              </div>
            </div>
            <div class="category-progress">
              <van-progress
                :percentage="category.percentage"
                :pivot-text="`${category.percentage.toFixed(1)}%`"
                stroke-width="8"
                color="#667eea"
              />
            </div>
          </div>
          <van-empty
            v-if="categories.length === 0"
            description="暂无分类数据"
          />
        </div>
      </div>

      <!-- 每日趋势 -->
      <div class="section">
        <div class="section-header">
          <div class="section-title">📈 每日趋势</div>
          <van-button
            size="small"
            type="primary"
            @click="showDaysPicker = true"
          >
            {{ selectedDays }} 天
          </van-button>
        </div>
        <div class="trend-list">
          <div
            v-for="item in dailyTrend"
            :key="item.date"
            class="trend-item"
          >
            <div class="trend-date">{{ formatDate(item.date) }}</div>
            <div class="trend-data">
              <div class="trend-row">
                <span class="label income-label">收入</span>
                <span class="value income-value">¥{{ formatAmount(item.income) }}</span>
              </div>
              <div class="trend-row">
                <span class="label expense-label">支出</span>
                <span class="value expense-value">¥{{ formatAmount(item.expense) }}</span>
              </div>
              <div class="trend-row">
                <span class="label">余额</span>
                <span class="value" :class="item.balance >= 0 ? 'income-value' : 'expense-value'">
                  ¥{{ formatAmount(item.balance) }}
                </span>
              </div>
              <div class="trend-row">
                <span class="label">记录数</span>
                <span class="value">{{ item.recordCount }} 笔</span>
              </div>
            </div>
          </div>
          <van-empty
            v-if="dailyTrend.length === 0"
            description="暂无趋势数据"
          />
        </div>
      </div>
    </div>

    <!-- 天数选择器 -->
    <van-popup v-model:show="showDaysPicker" position="bottom" round>
      <van-picker
        :columns="daysOptions"
        @confirm="onDaysConfirm"
        @cancel="showDaysPicker = false"
      />
    </van-popup>
  </div>
</template>

<style scoped>
.statistics-page {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 20px;
}

.loading-spinner {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 300px;
}

.content {
  padding: 16px;
}

.section {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #323233;
  margin-bottom: 12px;
}

/* 概览卡片 */
.overview-cards {
  margin-top: 12px;
}

.overview-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.overview-card.income {
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
}

.overview-card.expense {
  background: linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%);
}

.overview-card.balance {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.card-label {
  font-size: 12px;
  color: #969799;
  margin-bottom: 8px;
}

.overview-card.balance .card-label {
  color: rgba(255, 255, 255, 0.8);
}

.card-value {
  font-size: 24px;
  font-weight: bold;
  color: #323233;
}

.overview-card.balance .card-value {
  color: white;
}

/* 分类列表 */
.category-list {
  background: white;
  border-radius: 8px;
  padding: 12px;
}

.category-item {
  padding: 12px 0;
  border-bottom: 1px solid #f7f8fa;
}

.category-item:last-child {
  border-bottom: none;
}

.category-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.category-name {
  font-size: 14px;
  font-weight: 500;
  color: #323233;
  display: flex;
  align-items: center;
}

.category-stats {
  text-align: right;
}

.category-stats .amount {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 4px;
}

.category-stats .count {
  font-size: 12px;
  color: #969799;
}

.category-progress {
  margin-top: 8px;
}

/* 趋势列表 */
.trend-list {
  background: white;
  border-radius: 8px;
  padding: 12px;
}

.trend-item {
  display: flex;
  padding: 12px 0;
  border-bottom: 1px solid #f7f8fa;
}

.trend-item:last-child {
  border-bottom: none;
}

.trend-date {
  flex-shrink: 0;
  width: 60px;
  font-size: 14px;
  font-weight: 500;
  color: #323233;
  padding-top: 4px;
}

.trend-data {
  flex: 1;
}

.trend-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.trend-row:last-child {
  margin-bottom: 0;
}

.trend-row .label {
  font-size: 13px;
  color: #646566;
}

.trend-row .value {
  font-size: 13px;
  font-weight: 500;
  color: #323233;
}

.income-label {
  color: #07c160;
}

.expense-label {
  color: #ee0a24;
}

.income-value {
  color: #07c160;
}

.expense-value {
  color: #ee0a24;
}
</style>
