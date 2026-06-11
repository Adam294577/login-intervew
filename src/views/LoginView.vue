<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { LogIn, Lock, Mail } from '@lucide/vue'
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
    class="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4"
  >
    <div class="w-full max-w-md">
      <div class="rounded-2xl bg-white p-8 shadow-xl md:p-10">
        <div class="mb-8 text-center">
          <div
            class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white"
          >
            <LogIn class="h-8 w-8" />
          </div>
          <h1 class="mb-2 text-gray-900">歡迎回來</h1>
          <p class="text-gray-600">請登入您的帳號以繼續</p>
        </div>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          label-position="top"
          size="large"
          hide-required-asterisk
          @submit.prevent="handleLogin"
        >
          <el-form-item label="電子郵件" prop="email">
            <el-input v-model.trim="form.email" placeholder="your@email.com">
              <template #prefix>
                <Mail class="h-5 w-5 text-gray-400" />
              </template>
            </el-input>
          </el-form-item>

          <el-form-item label="密碼" prop="password">
            <el-input
              v-model="form.password"
              type="password"
              show-password
              placeholder="••••••••"
            >
              <template #prefix>
                <Lock class="h-5 w-5 text-gray-400" />
              </template>
            </el-input>
          </el-form-item>

          <div class="mb-6 flex items-center justify-between">
            <el-checkbox v-model="form.remember">記住我</el-checkbox>
            <span
              class="cursor-pointer text-sm text-indigo-600 hover:text-indigo-700"
            >
              忘記密碼？
            </span>
          </div>

          <el-button
            type="primary"
            size="large"
            class="w-full"
            :loading="loading"
            native-type="submit"
          >
            <LogIn v-if="!loading" class="mr-1 h-5 w-5" />
            登入
          </el-button>
        </el-form>

        <div class="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <p class="text-center text-base text-blue-800">
            💡 提示:輸入任意電子郵件和密碼即可登入
          </p>
        </div>
      </div>

      <p class="mt-6 text-center text-gray-600">
        還沒有帳號？
        <span class="cursor-pointer text-indigo-600 hover:text-indigo-700">
          立即註冊
        </span>
      </p>
    </div>
  </div>
</template>
