<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock, Message } from '@element-plus/icons-vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  email: '',
  password: '',
  remember: false,
})

const rules: FormRules<typeof form> = {
  email: [
    { required: true, message: '請輸入電子郵件', trigger: 'blur' },
    { type: 'email', message: '電子郵件格式不正確', trigger: 'blur' },
  ],
  password: [{ required: true, message: '請輸入密碼', trigger: 'blur' }],
}

async function handleLogin() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    auth.login(form.email, form.remember)
    ElMessage.success('登入成功')
    router.replace({ name: 'accounts' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-violet-100 px-4 py-10"
  >
    <div class="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
      <div class="mb-6 flex flex-col items-center">
        <div
          class="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" x2="3" y1="12" y2="12" />
          </svg>
        </div>
        <h1 class="text-xl font-semibold text-gray-800">歡迎回來</h1>
        <p class="mt-1 text-sm text-gray-400">請登入您的帳號以繼續</p>
      </div>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        size="large"
        @submit.prevent="handleLogin"
      >
        <el-form-item label="電子郵件" prop="email">
          <el-input
            v-model.trim="form.email"
            :prefix-icon="Message"
            placeholder="your@email.com"
          />
        </el-form-item>

        <el-form-item label="密碼" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            :prefix-icon="Lock"
            placeholder="請輸入密碼"
          />
        </el-form-item>

        <div class="mb-4 flex items-center justify-between">
          <el-checkbox v-model="form.remember">記住我</el-checkbox>
          <span class="cursor-pointer text-sm text-brand hover:underline">
            忘記密碼?
          </span>
        </div>

        <el-button
          type="primary"
          size="large"
          class="w-full"
          :loading="loading"
          native-type="submit"
        >
          登入
        </el-button>
      </el-form>

      <div
        class="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-sm text-amber-700"
      >
        <span>💡</span>
        <span>提示:輸入任意電子郵件和密碼即可登入</span>
      </div>
    </div>

    <p class="mt-6 text-sm text-gray-400">
      還沒有帳號?
      <span class="cursor-pointer text-brand hover:underline">立即註冊</span>
    </p>
  </div>
</template>
