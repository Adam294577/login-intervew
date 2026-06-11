import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

const INTERVIEWER_NAME = import.meta.env.VITE_INTERVIEWER_NAME

/** 共用 axios 實例 */
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
})

/** 請求攔截器:統一帶上身份 header 與 token */
request.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // 面試要求:每個請求都必須帶 interviewerName 才能辨識身份
  config.headers.set('interviewerName', INTERVIEWER_NAME)

  // 帶上登入後的 token(展示完整 auth 流程)
  const { token } = useAuthStore()
  if (token) config.headers.set('Authorization', `Bearer ${token}`)

  return config
})

/** 回應攔截器:統一錯誤處理與 401 自動登出 */
request.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      useAuthStore().logout()
      router.replace({ name: 'login' })
      ElMessage.error('登入已過期,請重新登入')
    } else {
      const message =
        error.response?.data?.message ||
        error.message ||
        '請求失敗,請稍後再試'
      ElMessage.error(message)
    }
    return Promise.reject(error)
  },
)

export default request
