<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showConfirmDialog } from 'vant'
import { useAdminStore } from '@/stores'
import { getUserStatistics } from '@/api/admin'

const router = useRouter()
const adminStore = useAdminStore()

// 统计数据
const stats = ref({
  totalUsers: 0,
  activeUsers: 0,
  disabledUsers: 0
})

// 加载数据
onMounted(async () => {
  try {
    const response = await getUserStatistics()
    stats.value = response.data.data
  } catch (error) {
    showToast({ message: '加载统计数据失败', type: 'fail' })
  }
})

/**
 * 退出登录
 */
const handleLogout = async () => {
  try {
    await showConfirmDialog({
      title: '确认退出',
      message: '确定要退出登录吗？'
    })

    adminStore.clearAuth()
    showToast({ message: '已退出登录', type: 'success' })
    router.push({ name: 'AdminLogin' })
  } catch {
    // 用户取消
  }
}

/**
 * 导航到用户管理
 */
const goToUsers = () => {
  router.push({ name: 'AdminUsers' })
}

/**
 * 导航到数据统计
 */
const goToStats = () => {
  router.push({ name: 'AdminStatistics' })
}

/**
 * 导航到系统设置
 */
const goToSettings = () => {
  router.push({ name: 'AdminSettings' })
}
</script>

<template>
  <div class="admin-dashboard">
    <!-- 顶部导航栏 -->
    <van-nav-bar
      title="管理后台"
      fixed
      placeholder
    >
      <template #right>
        <van-button size="small" type="danger" @click="handleLogout">
          退出
        </van-button>
      </template>
    </van-nav-bar>

    <!-- 欢迎信息 -->
    <div class="welcome-section">
      <div class="avatar">👨‍💼</div>
      <h2>欢迎，{{ adminStore.adminInfo?.nickname || adminStore.adminInfo?.username }}</h2>
      <p>管理员控制面板</p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-section">
      <van-row gutter="12">
        <van-col span="12">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-value">{{ stats.totalUsers }}</div>
            <div class="stat-label">总用户数</div>
          </div>
        </van-col>
        <van-col span="12">
          <div class="stat-card">
            <div class="stat-icon">✅</div>
            <div class="stat-value">{{ stats.activeUsers }}</div>
            <div class="stat-label">启用用户</div>
          </div>
        </van-col>
        <van-col span="12">
          <div class="stat-card">
            <div class="stat-icon">🚫</div>
            <div class="stat-value">{{ stats.disabledUsers }}</div>
            <div class="stat-label">禁用用户</div>
          </div>
        </van-col>
        <van-col span="12">
          <div class="stat-card">
            <div class="stat-icon">📊</div>
            <div class="stat-value">-</div>
            <div class="stat-label">数据统计</div>
          </div>
        </van-col>
      </van-row>
    </div>

    <!-- 功能菜单 -->
    <div class="menu-section">
      <van-cell-group inset>
        <van-cell
          title="用户管理"
          icon="friends-o"
          is-link
          @click="goToUsers"
        />
        <van-cell
          title="数据统计"
          icon="chart-trending-o"
          is-link
          @click="goToStats"
        />
        <van-cell
          title="系统设置"
          icon="setting-o"
          is-link
          @click="goToSettings"
        />
      </van-cell-group>
    </div>
  </div>
</template>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 20px;
}

.welcome-section {
  text-align: center;
  padding: 30px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.avatar {
  font-size: 48px;
  margin-bottom: 12px;
}

.welcome-section h2 {
  font-size: 24px;
  margin: 0 0 8px 0;
}

.welcome-section p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.stats-section {
  padding: 16px;
}

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  text-align: center;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: #969799;
}

.menu-section {
  margin-top: 16px;
}
</style>
