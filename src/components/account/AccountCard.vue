<script setup lang="ts">
import { computed } from 'vue'
import { Calendar, Mail, SquarePen, Trash2, User } from '@lucide/vue'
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
    class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
  >
    <div class="mb-4 flex items-start justify-between">
      <div class="flex items-center gap-3">
        <div
          class="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
        >
          <User class="h-6 w-6" />
        </div>
        <div>
          <h3 class="text-gray-900">{{ account.name }}</h3>
          <span
            class="mt-1 inline-block rounded-full px-2 py-1 text-md text-white"
            :class="isActive ? 'bg-green-500' : 'bg-gray-400'"
          >
            {{ statusLabel }}
          </span>
        </div>
      </div>
    </div>

    <div class="mb-4 space-y-3">
      <div class="flex items-center gap-2 text-gray-600">
        <Mail class="h-4 w-4 shrink-0" />
        <span class="break-all">{{ account.email }}</span>
      </div>
      <div class="flex items-center gap-2 text-gray-600">
        <User class="h-4 w-4 shrink-0" />
        <span>{{ roleLabel }}</span>
      </div>
      <div v-if="dateText" class="flex items-center gap-2 text-gray-600">
        <Calendar class="h-4 w-4 shrink-0" />
        <span>{{ dateText }}</span>
      </div>
    </div>

    <div class="flex gap-2 border-t border-gray-200 pt-4">
      <button
        type="button"
        class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-4 py-2 text-indigo-600 transition hover:bg-indigo-100"
        @click="emit('edit', account)"
      >
        <SquarePen class="h-4 w-4" />
        編輯
      </button>
      <button
        type="button"
        class="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-red-600 transition hover:bg-red-100"
        @click="emit('delete', account)"
      >
        <Trash2 class="h-4 w-4" />
        刪除
      </button>
    </div>
  </div>
</template>
