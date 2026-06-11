<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Search, Users } from '@lucide/vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import StatCard from '@/components/account/StatCard.vue'
import AccountCard from '@/components/account/AccountCard.vue'
import AccountFormDialog from '@/components/account/AccountFormDialog.vue'
import { useAccountStore } from '@/stores/account'
import { useAuthStore } from '@/stores/auth'
import { useDebounce } from '@/composables/useDebounce'
import type { Account, AccountFormDto } from '@/types/account'

const router = useRouter()
const store = useAccountStore()
const auth = useAuthStore()

// 搜尋:輸入即時顯示,過濾延遲 300ms(debounce)
const searchInput = ref('')
const debouncedKeyword = useDebounce(searchInput, 300)
watch(debouncedKeyword, (value) => (store.keyword = value))

// 新增 / 編輯對話框
const dialogVisible = ref(false)
const editingAccount = ref<Account | null>(null)
const saving = ref(false)

function openCreate() {
  editingAccount.value = null
  dialogVisible.value = true
}

function openEdit(account: Account) {
  editingAccount.value = account
  dialogVisible.value = true
}

async function handleSubmit(payload: AccountFormDto) {
  saving.value = true
  try {
    if (editingAccount.value) {
      await store.updateAccount(editingAccount.value.id, payload)
      ElMessage.success('帳號更新成功')
    } else {
      await store.createAccount(payload)
      ElMessage.success('帳號新增成功')
    }
    dialogVisible.value = false
  } catch {
    // 錯誤訊息已由 axios 攔截器統一提示
  } finally {
    saving.value = false
  }
}

async function handleDelete(account: Account) {
  try {
    await ElMessageBox.confirm(
      `確定要刪除「${account.name}」這個帳號嗎?`,
      '確認刪除',
      {
        type: 'warning',
        confirmButtonText: '刪除',
        cancelButtonText: '取消',
        confirmButtonClass: 'el-button--danger',
      },
    )
  } catch {
    return // 使用者取消
  }

  try {
    await store.removeAccount(account.id)
    ElMessage.success('帳號刪除成功')
  } catch {
    // 錯誤訊息已由攔截器提示
  }
}

function handleLogout() {
  auth.logout()
  router.replace({ name: 'login' })
}

onMounted(() => store.fetchList())
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <AppHeader @logout="handleLogout" />

    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <!-- 搜尋 + 新增 -->
      <div class="mb-6 flex flex-col gap-4 sm:flex-row">
        <el-input
          v-model="searchInput"
          size="large"
          clearable
          placeholder="搜尋帳號（姓名、郵件、角色）..."
          class="flex-1"
        >
          <template #prefix>
            <Search class="h-5 w-5 text-gray-400" />
          </template>
        </el-input>
        <el-button
          type="primary"
          size="large"
          class="w-full sm:w-auto"
          @click="openCreate"
        >
          <Plus class="mr-1 h-5 w-5" />
          新增帳號
        </el-button>
      </div>

      <!-- 統計卡 -->
      <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="總帳號數" :value="store.total" />
        <StatCard label="啟用中" :value="store.activeCount" />
        <StatCard label="已停用" :value="store.inactiveCount" />
      </div>

      <!-- 載入中 -->
      <div
        v-if="store.loading"
        v-loading="true"
        element-loading-text="載入中..."
        class="min-h-[240px] rounded-lg"
      />

      <!-- 載入失敗 -->
      <div
        v-else-if="store.error"
        class="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-6 py-16 text-center shadow-sm"
      >
        <Users class="mb-4 h-14 w-14 text-gray-300" />
        <p class="font-semibold text-gray-900">載入失敗</p>
        <p class="mt-1 mb-4 text-sm text-gray-500">{{ store.error }}</p>
        <el-button type="primary" @click="store.fetchList()">重新載入</el-button>
      </div>

      <!-- 空資料 -->
      <div
        v-else-if="!store.filteredList.length"
        class="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-6 py-16 text-center shadow-sm"
      >
        <Users class="mb-4 h-14 w-14 text-gray-300" />
        <p class="font-semibold text-gray-900">找不到帳號</p>
        <p class="mt-1 text-sm text-gray-500">
          {{ store.keyword ? '沒有符合搜尋條件的帳號' : '目前還沒有任何帳號' }}
        </p>
      </div>

      <!-- 帳號卡片網格 -->
      <div
        v-else
        class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        <AccountCard
          v-for="account in store.filteredList"
          :key="account.id"
          :account="account"
          @edit="openEdit"
          @delete="handleDelete"
        />
      </div>
    </main>

    <AccountFormDialog
      v-model="dialogVisible"
      :account="editingAccount"
      :submitting="saving"
      @submit="handleSubmit"
    />
  </div>
</template>
