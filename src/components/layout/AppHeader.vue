<script setup lang="ts">
import { SwitchButton, UserFilled } from '@element-plus/icons-vue'

const emit = defineEmits<{ logout: [] }>()
</script>

<template>
  <header class="border-b border-gray-100 bg-white">
    <div
      class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6"
    >
      <div class="flex items-center gap-3">
        <div
          class="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white"
        >
          <el-icon :size="22"><UserFilled /></el-icon>
        </div>
        <div>
          <h1 class="text-lg font-bold leading-tight text-gray-800">
            帳號管理系統
          </h1>
          <p class="text-xs text-gray-400">管理您的所有帳號</p>
        </div>
      </div>

      <el-button text @click="emit('logout')">
        <el-icon class="mr-1"><SwitchButton /></el-icon>
        登出
      </el-button>
    </div>
  </header>
</template>
