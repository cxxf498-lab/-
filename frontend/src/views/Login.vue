<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import { useAuthStore } from '@/stores'
import { authApi } from '@/api'

const router = useRouter()
const authStore = useAuthStore()

// 表单数据
const formData = ref({
  email: '',
  password: ''
})

// 加载状态
const loading = ref(false)

/**
 * 处理登录
 */
const handleLogin = async () => {
  // 表单验证
  if (!formData.value.email) {
    showToast('请输入邮箱')
    return
  }
  if (!formData.value.password) {
    showToast('请输入密码')
    return
  }

  try {
    loading.value = true
    const response = await authApi.login(formData.value)

    // 保存登录状态
    const loginData = response.data.data
    authStore.setAuth(loginData.token, loginData.user)

    showToast({
      message: '登录成功',
      type: 'success'
    })

    // 跳转到首页
    router.push({ name: 'Records' })
  } catch (error: any) {
    console.error('Login error:', error)
    showToast({
      message: error.response?.data?.message || '登录失败',
      type: 'fail'
    })
  } finally {
    loading.value = false
  }
}

/**
 * 跳转到注册页
 */
const goToRegister = () => {
  router.push({ name: 'Register' })
}
</script>

<template>
  <div class="login-page">
    <!-- 顶部标题 -->
    <div class="header">
      <h1 class="title">个人记账簿</h1>
      <p class="subtitle">欢迎回来</p>
    </div>

    <!-- 登录表单 -->
    <div class="form-container">
      <van-form @submit="handleLogin">
        <van-cell-group inset>
          <van-field
            v-model="formData.email"
            name="email"
            label="邮箱"
            placeholder="请输入邮箱"
            type="email"
            :rules="[{ required: true, message: '请输入邮箱' }]"
            clearable
          />
          <van-field
            v-model="formData.password"
            name="password"
            label="密码"
            placeholder="请输入密码"
            type="password"
            :rules="[{ required: true, message: '请输入密码' }]"
            clearable
          />
        </van-cell-group>

        <div class="button-group">
          <van-button
            round
            block
            type="primary"
            native-type="submit"
            :loading="loading"
            loading-text="登录中..."
          >
            登录
          </van-button>

          <van-button
            round
            block
            plain
            type="primary"
            @click="goToRegister"
            class="register-btn"
          >
            还没有账号？立即注册
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 20px 40px;
}

.header {
  text-align: center;
  margin-bottom: 60px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  color: white;
  margin: 0 0 10px 0;
}

.subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.form-container {
  max-width: 400px;
  margin: 0 auto;
}

.button-group {
  padding: 20px 16px;
}

.register-btn {
  margin-top: 12px;
}

:deep(.van-cell-group) {
  border-radius: 12px;
  overflow: hidden;
}

:deep(.van-cell) {
  padding: 14px 16px;
}

:deep(.van-field__label) {
  width: 60px;
}
</style>
