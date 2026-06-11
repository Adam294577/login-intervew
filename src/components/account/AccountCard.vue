<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, Delete, EditPen, Message, User } from '@element-plus/icons-vue'
import {
  AccountStatus,
  ROLE_LABEL,
  STATUS_LABEL,
  type Account,
} from '@/types/account'

const props = defineProps<{ account: Account }>()

const emit = defineEmits<{
  edit: [account: Account]
  delete: [account: Account]
}>()

const roleLabel = computed(() => ROLE_LABEL[props.account.roleLevel] ?? '—')
const statusLabel = computed(() => STATUS_LABEL[props.account.status] ?? '—')
const isActive = computed(() => props.account.status === AccountStatus.ON)

/** 將建立時間格式化為 YYYY-MM-DD,無資料則不顯示 */
const dateText = computed(() => {
  const raw = props.account.createdAt ?? props.account.updatedAt
  if (!raw) return ''
  const date = new Date(raw)
  if (Number.isNaN(date.getTime())) return String(raw).slice(0, 10)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
})
</script>

<template>
  <div
    class="flex flex-col rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
  >
    <div class="flex items-start gap-3">
      <div
        class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 text-white"
      >
        <el-icon :size="22"><User /></el-icon>
      </div>
      <div class="min-w-0">
        <h3 class="truncate font-semibold text-gray-800">
          {{ account.name }}
        </h3>
        <span
          class="mt-1 inline-block rounded-md px-2.5 py-0.5 text-xs font-medium text-white"
          :class="isActive ? 'bg-green-500' : 'bg-gray-400'"
        >
          {{ statusLabel }}
        </span>
      </div>
    </div>

    <div class="mt-4 space-y-2 text-sm text-gray-500">
      <p class="flex items-center gap-2">
        <el-icon><Message /></el-icon>
        <span class="truncate">{{ account.email }}</span>
      </p>
      <p class="flex items-center gap-2">
        <el-icon><User /></el-icon>
        <span>{{ roleLabel }}</span>
      </p>
      <p v-if="dateText" class="flex items-center gap-2">
        <el-icon><Calendar /></el-icon>
        <span>{{ dateText }}</span>
      </p>
    </div>

    <div class="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
      <button
        type="button"
        class="flex items-center justify-center gap-1 rounded-lg bg-indigo-50 py-2 text-sm font-medium text-brand transition hover:bg-indigo-100"
        @click="emit('edit', account)"
      >
        <el-icon><EditPen /></el-icon>
        編輯
      </button>
      <button
        type="button"
        class="flex items-center justify-center gap-1 rounded-lg bg-red-50 py-2 text-sm font-medium text-red-500 transition hover:bg-red-100"
        @click="emit('delete', account)"
      >
        <el-icon><Delete /></el-icon>
        刪除
      </button>
    </div>
  </div>
</template>
