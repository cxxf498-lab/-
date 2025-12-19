<script setup lang="ts">
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores'

const authStore = useAuthStore()

// 应用启动时恢复登录状态
onMounted(() => {
  authStore.restoreAuth()
})
</script>

<template>
  <router-view />
</template>

<style>
/* 全局样式已在 style.css 中定义 */
</style>
