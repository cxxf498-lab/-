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
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

// 加载状态
const loading = ref(false)

/**
 * 处理注册
 */
const handleRegister = async () => {
  // 表单验证
  if (!formData.value.username) {
    showToast('请输入用户名')
    return
  }
  if (!formData.value.email) {
    showToast('请输入邮箱')
    return
  }
  if (!formData.value.password) {
    showToast('请输入密码')
    return
  }
  if (formData.value.password.length < 6) {
    showToast('密码至少6位')
    return
  }
  if (formData.value.password !== formData.value.confirmPassword) {
    showToast('两次密码不一致')
    return
  }

  try {
    loading.value = true
    const response = await authApi.register({
      username: formData.value.username,
      email: formData.value.email,
      password: formData.value.password
    })

    // 保存登录状态
    const registerData = response.data.data
    authStore.setAuth(registerData.token, registerData.user)

    showToast({
      message: '注册成功',
      type: 'success'
    })

    // 跳转到首页
    router.push({ name: 'Records' })
  } catch (error: any) {
    console.error('Register error:', error)
    showToast({
      message: error.response?.data?.message || '注册失败',
      type: 'fail'
    })
  } finally {
    loading.value = false
  }
}

/**
 * 返回登录页
 */
const goToLogin = () => {
  router.push({ name: 'Login' })
}
</script>

<template>
  <div class="register-page">
    <!-- 顶部导航 -->
    <van-nav-bar
      title="注册账号"
      left-text="返回"
      left-arrow
      @click-left="goToLogin"
      class="nav-bar"
    />

    <!-- 注册表单 -->
    <div class="form-container">
      <van-form @submit="handleRegister">
        <van-cell-group inset>
          <van-field
            v-model="formData.username"
            name="username"
            label="用户名"
            placeholder="请输入用户名"
            :rules="[{ required: true, message: '请输入用户名' }]"
            clearable
          />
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
            placeholder="请输入密码（至少6位）"
            type="password"
            :rules="[{ required: true, message: '请输入密码' }]"
            clearable
          />
          <van-field
            v-model="formData.confirmPassword"
            name="confirmPassword"
            label="确认密码"
            placeholder="请再次输入密码"
            type="password"
            :rules="[{ required: true, message: '请再次输入密码' }]"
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
            loading-text="注册中..."
          >
            立即注册
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.nav-bar {
  background: transparent;
}

:deep(.van-nav-bar__title) {
  color: white;
  font-weight: bold;
}

:deep(.van-nav-bar__text),
:deep(.van-icon) {
  color: white;
}

.form-container {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
}

.button-group {
  padding: 20px 16px;
}

:deep(.van-cell-group) {
  border-radius: 12px;
  overflow: hidden;
}

:deep(.van-cell) {
  padding: 14px 16px;
}

:deep(.van-field__label) {
  width: 80px;
}
</style>
