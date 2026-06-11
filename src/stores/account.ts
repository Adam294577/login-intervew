import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { accountApi } from '@/api/account'
import {
  AccountStatus,
  ROLE_LABEL,
  type Account,
  type AccountFormDto,
} from '@/types/account'

export const useAccountStore = defineStore('account', () => {
  const list = ref<Account[]>([])
  const loading = ref(false)
  const error = ref('')
  /** 搜尋關鍵字(已 debounce,由 view 寫入) */
  const keyword = ref('')

  // ---- 統計(以 getter 計算,避免重複 state)----
  const total = computed(() => list.value.length)
  const activeCount = computed(
    () => list.value.filter((a) => a.status === AccountStatus.ON).length,
  )
  const inactiveCount = computed(
    () => list.value.filter((a) => a.status === AccountStatus.OFF).length,
  )

  /** 依關鍵字過濾(比對 姓名 / Email / 角色中文) */
  const filteredList = computed(() => {
    const kw = keyword.value.trim().toLowerCase()
    if (!kw) return list.value
    return list.value.filter((a) => {
      const role = ROLE_LABEL[a.roleLevel] ?? ''
      return (
        a.name?.toLowerCase().includes(kw) ||
        a.email?.toLowerCase().includes(kw) ||
        role.toLowerCase().includes(kw)
      )
    })
  })

  /** 載入帳號列表 */
  async function fetchList(): Promise<void> {
    loading.value = true
    error.value = ''
    try {
      const { data } = await accountApi.getList()
      list.value = data
    } catch {
      error.value = '載入帳號資料失敗,請稍後再試'
    } finally {
      loading.value = false
    }
  }

  /** 新增後重新載入列表 */
  async function createAccount(payload: AccountFormDto): Promise<void> {
    await accountApi.create(payload)
    await fetchList()
  }

  /** 更新後重新載入列表 */
  async function updateAccount(
    id: string,
    payload: AccountFormDto,
  ): Promise<void> {
    await accountApi.update(id, payload)
    await fetchList()
  }

  /** 刪除後重新載入列表 */
  async function removeAccount(id: string): Promise<void> {
    await accountApi.remove(id)
    await fetchList()
  }

  return {
    list,
    loading,
    error,
    keyword,
    total,
    activeCount,
    inactiveCount,
    filteredList,
    fetchList,
    createAccount,
    updateAccount,
    removeAccount,
  }
})
