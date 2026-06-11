<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ROLE_OPTIONS, STATUS_OPTIONS } from '@/constants/account'
import {
  AccountStatus,
  RoleLevel,
  type Account,
  type AccountFormDto,
} from '@/types/account'

/** 對話框顯隱(defineModel 雙向綁定) */
const visible = defineModel<boolean>({ required: true })

const props = defineProps<{
  /** 要編輯的帳號;null 代表新增 */
  account?: Account | null
  /** 送出中(避免重複送出) */
  submitting?: boolean
}>()

const emit = defineEmits<{ submit: [payload: AccountFormDto] }>()

const isEdit = computed(() => !!props.account)

const formRef = ref<FormInstance>()

function emptyForm(): AccountFormDto {
  return {
    name: '',
    email: '',
    roleLevel: RoleLevel.USER,
    status: AccountStatus.ON,
  }
}

const form = reactive<AccountFormDto>(emptyForm())

const rules: FormRules<AccountFormDto> = {
  name: [{ required: true, message: '請輸入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '請輸入電子郵件', trigger: 'blur' },
    { type: 'email', message: '電子郵件格式不正確', trigger: 'blur' },
  ],
  roleLevel: [{ required: true, message: '請選擇角色', trigger: 'change' }],
  status: [{ required: true, message: '請選擇狀態', trigger: 'change' }],
}

// 開啟時依 account 帶入資料或清空,並清除舊驗證狀態
watch(visible, (open) => {
  if (!open) return
  if (props.account) {
    Object.assign(form, {
      name: props.account.name,
      email: props.account.email,
      roleLevel: props.account.roleLevel,
      status: props.account.status,
    })
  } else {
    Object.assign(form, emptyForm())
  }
  formRef.value?.clearValidate()
})

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return
  emit('submit', { ...form })
}
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="isEdit ? '編輯帳號' : '新增帳號'"
    width="min(448px, 92vw)"
    align-center
    class="account-form-dialog"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
      size="large"
      require-asterisk-position="right"
      @submit.prevent="handleSubmit"
    >
      <el-form-item label="姓名" prop="name">
        <el-input v-model.trim="form.name" placeholder="請輸入姓名" />
      </el-form-item>

      <el-form-item label="電子郵件" prop="email">
        <el-input v-model.trim="form.email" placeholder="email@example.com" />
      </el-form-item>

      <el-form-item label="角色" prop="roleLevel">
        <el-select v-model="form.roleLevel" placeholder="請選擇角色" class="w-full">
          <el-option
            v-for="opt in ROLE_OPTIONS"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="狀態" prop="status">
        <el-select v-model="form.status" placeholder="請選擇狀態" class="w-full">
          <el-option
            v-for="opt in STATUS_OPTIONS"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="flex gap-3">
        <el-button
          size="large"
          class="dialog-cancel-btn flex-1"
          @click="visible = false"
        >
          取消
        </el-button>
        <el-button
          type="primary"
          size="large"
          class="flex-1"
          :loading="submitting"
          @click="handleSubmit"
        >
          {{ isEdit ? '儲存變更' : '新增帳號' }}
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
