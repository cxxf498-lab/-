<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showConfirmDialog } from 'vant'
import { getUsers, updateUserStatus, deleteUser, type User } from '@/api/admin'

const router = useRouter()

// 用户列表
const users = ref<User[]>([])
const loading = ref(false)
const refreshing = ref(false)

// 分页
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const finished = ref(false)

// 筛选
const activeStatus = ref<number | undefined>(undefined)
const showStatusPicker = ref(false)
const statusOptions = [
  { text: '全部', value: undefined },
  { text: '正常', value: 1 },
  { text: '已禁用', value: 0 }
]

/**
 * 加载用户列表
 */
const loadUsers = async (isRefresh = false) => {
  try {
    if (isRefresh) {
      page.value = 1
      users.value = []
      finished.value = false
    }

    loading.value = true
    const response = await getUsers({
      page: page.value,
      pageSize: pageSize.value,
      status: activeStatus.value
    })

    const data = response.data.data

    if (isRefresh) {
      users.value = data.users
    } else {
      users.value.push(...data.users)
    }

    total.value = data.total

    // 判断是否已加载全部
    if (users.value.length >= total.value) {
      finished.value = true
    } else {
      page.value++
    }
  } catch (error: any) {
    showToast({
      message: error.response?.data?.message || '加载失败',
      type: 'fail'
    })
  } finally {
    loading.value = false
    refreshing.value = false
  }
}

/**
 * 下拉刷新
 */
const onRefresh = async () => {
  refreshing.value = true
  await loadUsers(true)
}

/**
 * 切换用户状态
 */
const handleToggleStatus = async (user: User) => {
  const newStatus = user.status === 1 ? 0 : 1
  const action = newStatus === 1 ? '启用' : '禁用'

  try {
    await showConfirmDialog({
      title: `确认${action}`,
      message: `确定要${action}用户 ${user.nickname || user.email || user.phone} 吗？`
    })

    await updateUserStatus(user.id, newStatus)
    showToast({ message: `${action}成功`, type: 'success' })

    // 更新本地数据
    user.status = newStatus
  } catch (error: any) {
    if (error !== 'cancel') {
      showToast({
        message: error.response?.data?.message || `${action}失败`,
        type: 'fail'
      })
    }
  }
}

/**
 * 删除用户
 */
const handleDeleteUser = async (user: User) => {
  try {
    await showConfirmDialog({
      title: '确认删除',
      message: `确定要删除用户 ${user.nickname || user.email || user.phone} 吗？此操作不可恢复！`
    })

    await deleteUser(user.id)
    showToast({ message: '删除成功', type: 'success' })

    // 刷新列表
    await loadUsers(true)
  } catch (error: any) {
    if (error !== 'cancel') {
      showToast({
        message: error.response?.data?.message || '删除失败',
        type: 'fail'
      })
    }
  }
}

/**
 * 状态筛选确认
 */
const onStatusConfirm = (value: { value: number | undefined }) => {
  activeStatus.value = value.value
  showStatusPicker.value = false
  loadUsers(true)
}

/**
 * 格式化日期
 */
const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('zh-CN')
}

/**
 * 返回主页
 */
const goBack = () => {
  router.back()
}

onMounted(() => {
  loadUsers()
})
</script>

<template>
  <div class="user-management-page">
    <!-- 顶部导航栏 -->
    <van-nav-bar
      title="用户管理"
      left-arrow
      fixed
      placeholder
      @click-left="goBack"
    >
      <template #right>
        <van-button size="small" @click="showStatusPicker = true">
          筛选
        </van-button>
      </template>
    </van-nav-bar>

    <!-- 统计信息 -->
    <div class="stats-bar">
      <span>共 {{ total }} 个用户</span>
    </div>

    <!-- 用户列表 -->
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="loadUsers"
      >
        <van-cell-group inset v-for="user in users" :key="user.id">
          <van-cell>
            <template #title>
              <div class="user-info">
                <div class="user-name">
                  {{ user.nickname || user.email || user.phone || '未命名用户' }}
                </div>
                <van-tag :type="user.status === 1 ? 'success' : 'danger'" size="medium">
                  {{ user.status === 1 ? '正常' : '已禁用' }}
                </van-tag>
              </div>
            </template>
            <template #label>
              <div class="user-detail">
                <div v-if="user.email">邮箱: {{ user.email }}</div>
                <div v-if="user.phone">手机: {{ user.phone }}</div>
                <div>注册时间: {{ formatDate(user.createdAt) }}</div>
              </div>
            </template>
            <template #right-icon>
              <div class="action-buttons">
                <van-button
                  size="small"
                  :type="user.status === 1 ? 'warning' : 'success'"
                  @click="handleToggleStatus(user)"
                >
                  {{ user.status === 1 ? '禁用' : '启用' }}
                </van-button>
                <van-button
                  size="small"
                  type="danger"
                  @click="handleDeleteUser(user)"
                >
                  删除
                </van-button>
              </div>
            </template>
          </van-cell>
        </van-cell-group>
      </van-list>
    </van-pull-refresh>

    <!-- 状态筛选器 -->
    <van-popup v-model:show="showStatusPicker" position="bottom">
      <van-picker
        :columns="statusOptions"
        @confirm="onStatusConfirm"
        @cancel="showStatusPicker = false"
      />
    </van-popup>
  </div>
</template>

<style scoped>
.user-management-page {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 20px;
}

.stats-bar {
  padding: 12px 16px;
  background: white;
  font-size: 14px;
  color: #646566;
  border-bottom: 1px solid #ebedf0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.user-name {
  font-size: 16px;
  font-weight: 500;
}

.user-detail {
  font-size: 12px;
  color: #969799;
  line-height: 1.6;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

:deep(.van-cell-group) {
  margin: 12px 0;
}

:deep(.van-cell) {
  padding: 16px;
}
</style>
