<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores'
import { showConfirmDialog } from 'vant'

const router = useRouter()
const authStore = useAuthStore()

/**
 * 退出登录
 */
const handleLogout = async () => {
  try {
    await showConfirmDialog({
      title: '提示',
      message: '确定要退出登录吗？',
    })

    authStore.clearAuth()
    router.push({ name: 'Login' })
  } catch {
    // 用户取消
  }
}
</script>

<template>
  <div class="profile-page">
    <van-nav-bar title="个人中心" fixed placeholder />
    <div class="content">
      <van-cell-group inset>
        <van-cell title="用户名" :value="authStore.user?.username || '-'" />
        <van-cell title="邮箱" :value="authStore.user?.email || '-'" />
      </van-cell-group>

      <div class="button-group">
        <van-button
          block
          type="danger"
          round
          @click="handleLogout"
        >
          退出登录
        </van-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.content {
  padding: 20px;
}

.button-group {
  margin-top: 20px;
  padding: 0 16px;
}
</style>
