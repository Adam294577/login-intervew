import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const TOKEN_KEY = 'auth_token'

/** 從持久層還原 token(記住我存 localStorage,否則存 sessionStorage) */
function readToken(): string {
  return (
    localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || ''
  )
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(readToken())

  const isLoggedIn = computed(() => !!token.value)

  /**
   * 登入。
   * 本題 API 無真實登入端點,依題意「任意 Email + 密碼即可登入」,
   * 於前端產生 mock token 並持久化,完整展示 登入 → 儲存 → 守衛 → 登出 流程。
   * @param email    使用者輸入的 Email
   * @param remember 是否記住我(true 存 localStorage,跨分頁/重開保留)
   */
  function login(email: string, remember: boolean): void {
    const mockToken = `mock.${btoa(encodeURIComponent(email))}.${Date.now()}`
    token.value = mockToken

    const storage = remember ? localStorage : sessionStorage
    const fallback = remember ? sessionStorage : localStorage
    storage.setItem(TOKEN_KEY, mockToken)
    fallback.removeItem(TOKEN_KEY)
  }

  /** 登出:清除 token 與持久層 */
  function logout(): void {
    token.value = ''
    localStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
  }

  return { token, isLoggedIn, login, logout }
})
