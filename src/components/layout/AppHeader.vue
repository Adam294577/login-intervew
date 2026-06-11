<script setup lang="ts">
import { LogOut, Users } from '@lucide/vue'

const emit = defineEmits<{ logout: [] }>()
</script>

<template>
  <header class="border-b border-gray-200 bg-white shadow-sm">
    <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div
        class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex items-center gap-3">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600"
          >
            <Users class="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 class="text-2xl font-base text-gray-900">帳號管理系統</h1>
            <p class="text-md text-gray-600">管理您的所有帳號</p>
          </div>
        </div>

        <button
          type="button"
          class="flex items-center gap-2 rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
          @click="emit('logout')"
        >
          <LogOut class="h-5 w-5" />
          <span>登出</span>
        </button>
      </div>
    </div>
  </header>
</template>
