<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showConfirmDialog } from 'vant'
import { useAdminStore } from '@/stores'
import {
  getAdminInfo,
  updateAdminProfile,
  changeAdminPassword,
  type UpdateProfileParams,
  type ChangePasswordParams
} from '@/api/admin'

const router = useRouter()
const adminStore = useAdminStore()

// 个人资料表单
const profileForm = ref<UpdateProfileParams>({
  nickname: adminStore.adminInfo?.nickname || ''
})

// 修改密码表单
const passwordForm = ref<ChangePasswordParams>({
  oldPassword: '',
  newPassword: ''
})

// 确认新密码
const confirmPassword = ref('')

// 加载状态
const profileLoading = ref(false)
const passwordLoading = ref(false)

/**
 * 更新个人资料
 */
const handleUpdateProfile = async () => {
  if (!profileForm.value.nickname?.trim()) {
    showToast({ message: '请输入昵称', type: 'fail' })
    return
  }

  try {
    profileLoading.value = true
    const response = await updateAdminProfile(profileForm.value)
    const updatedAdmin = response.data.data

    // 更新本地存储
    adminStore.setAdminInfo(updatedAdmin)

    showToast({ message: '个人资料更新成功', type: 'success' })
  } catch (error: any) {
    showToast({
      message: error.response?.data?.message || '更新失败',
      type: 'fail'
    })
  } finally {
    profileLoading.value = false
  }
}

/**
 * 修改密码
 */
const handleChangePassword = async () => {
  // 表单验证
  if (!passwordForm.value.oldPassword) {
    showToast({ message: '请输入旧密码', type: 'fail' })
    return
  }

  if (!passwordForm.value.newPassword) {
    showToast({ message: '请输入新密码', type: 'fail' })
    return
  }

  if (passwordForm.value.newPassword.length < 6) {
    showToast({ message: '新密码至少需要6个字符', type: 'fail' })
    return
  }

  if (passwordForm.value.newPassword !== confirmPassword.value) {
    showToast({ message: '两次输入的密码不一致', type: 'fail' })
    return
  }

  try {
    await showConfirmDialog({
      title: '确认修改',
      message: '修改密码后需要重新登录，确定要继续吗？'
    })

    passwordLoading.value = true
    await changeAdminPassword(passwordForm.value)

    showToast({ message: '密码修改成功，请重新登录', type: 'success' })

    // 清除登录状态并跳转到登录页
    setTimeout(() => {
      adminStore.clearAuth()
      router.push({ name: 'AdminLogin' })
    }, 1500)
  } catch (error: any) {
    // 用户取消或请求失败
    if (error !== 'cancel') {
      showToast({
        message: error.response?.data?.message || '修改密码失败',
        type: 'fail'
      })
    }
  } finally {
    passwordLoading.value = false
  }
}

/**
 * 刷新管理员信息
 */
const refreshAdminInfo = async () => {
  try {
    const response = await getAdminInfo()
    const admin = response.data.data
    adminStore.setAdminInfo(admin)
    profileForm.value.nickname = admin.nickname || ''
  } catch (error) {
    showToast({ message: '加载管理员信息失败', type: 'fail' })
  }
}

// 页面加载时刷新信息
refreshAdminInfo()
</script>

<template>
  <div class="settings-page">
    <!-- 顶部导航栏 -->
    <van-nav-bar
      title="系统设置"
      left-arrow
      fixed
      placeholder
      @click-left="$router.back()"
    />

    <div class="content">
      <!-- 个人资料设置 -->
      <div class="section">
        <div class="section-title">👤 个人资料</div>
        <van-cell-group inset>
          <van-field
            v-model="adminStore.adminInfo!.username"
            label="用户名"
            disabled
            readonly
          />
          <van-field
            v-model="profileForm.nickname"
            label="昵称"
            placeholder="请输入昵称"
            clearable
          />
        </van-cell-group>
        <div class="button-wrapper">
          <van-button
            type="primary"
            block
            :loading="profileLoading"
            @click="handleUpdateProfile"
          >
            保存资料
          </van-button>
        </div>
      </div>

      <!-- 修改密码 -->
      <div class="section">
        <div class="section-title">🔒 修改密码</div>
        <van-cell-group inset>
          <van-field
            v-model="passwordForm.oldPassword"
            type="password"
            label="旧密码"
            placeholder="请输入旧密码"
            clearable
          />
          <van-field
            v-model="passwordForm.newPassword"
            type="password"
            label="新密码"
            placeholder="请输入新密码（至少6位）"
            clearable
          />
          <van-field
            v-model="confirmPassword"
            type="password"
            label="确认密码"
            placeholder="请再次输入新密码"
            clearable
          />
        </van-cell-group>
        <div class="button-wrapper">
          <van-button
            type="warning"
            block
            :loading="passwordLoading"
            @click="handleChangePassword"
          >
            修改密码
          </van-button>
        </div>
      </div>

      <!-- 系统信息 -->
      <div class="section">
        <div class="section-title">ℹ️ 系统信息</div>
        <van-cell-group inset>
          <van-cell title="系统名称" value="个人记账簿管理后台" />
          <van-cell title="版本号" value="v1.0.0" />
          <van-cell title="构建时间" value="2025-12" />
        </van-cell-group>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-page {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 20px;
}

.content {
  padding: 16px;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: bold;
  color: #323233;
  margin-bottom: 12px;
}

.button-wrapper {
  margin-top: 16px;
  padding: 0 16px;
}
</style>
