<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useAdminStore } from '@/stores'
import { adminLogin } from '@/api/admin'

const router = useRouter()
const adminStore = useAdminStore()

// 表单数据
const formData = ref({
  username: '',
  password: ''
})

// 加载状态
const loading = ref(false)

/**
 * 处理登录
 */
const handleLogin = async () => {
  if (!formData.value.username) {
    showToast('请输入用户名')
    return
  }
  if (!formData.value.password) {
    showToast('请输入密码')
    return
  }

  try {
    loading.value = true
    const response = await adminLogin(formData.value)
    const loginData = response.data.data

    adminStore.setAuth(loginData.token, loginData.admin)
    showToast({ message: '登录成功', type: 'success' })
    router.push({ name: 'AdminDashboard' })
  } catch (error: any) {
    showToast({
      message: error.response?.data?.message || '登录失败，请检查用户名和密码',
      type: 'fail'
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-login-page">
    <div class="login-container">
      <!-- Logo 和标题 -->
      <div class="header">
        <div class="logo">🔐</div>
        <h1 class="title">管理后台</h1>
        <p class="subtitle">Personal Ledger Admin</p>
      </div>

      <!-- 登录表单 -->
      <van-form @submit="handleLogin">
        <van-cell-group inset>
          <van-field
            v-model="formData.username"
            name="username"
            label="用户名"
            placeholder="请输入管理员用户名"
            :rules="[{ required: true, message: '请输入用户名' }]"
            clearable
          />
          <van-field
            v-model="formData.password"
            type="password"
            name="password"
            label="密码"
            placeholder="请输入密码"
            :rules="[{ required: true, message: '请输入密码' }]"
            clearable
          />
        </van-cell-group>

        <div class="button-container">
          <van-button
            round
            block
            type="primary"
            native-type="submit"
            :loading="loading"
          >
            登录
          </van-button>
        </div>
      </van-form>

      <!-- 提示信息 -->
      <div class="tips">
        <p>默认账号：admin / admin123</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  width: 100%;
  max-width: 400px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  font-size: 64px;
  margin-bottom: 16px;
}

.title {
  font-size: 28px;
  font-weight: bold;
  color: white;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.button-container {
  margin: 24px 16px;
}

.tips {
  text-align: center;
  margin-top: 20px;
}

.tips p {
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  margin: 8px 0;
}

:deep(.van-cell-group) {
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

:deep(.van-button--primary) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}
</style>
