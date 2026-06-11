<script setup lang="ts">
defineProps<{
  /** 統計項目名稱 */
  label: string
  /** 數值 */
  value: number
}>()
</script>

<template>
  <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
    <p class="mb-1 text-md text-gray-600">{{ label }}</p>
    <p class="text-base text-gray-900">{{ value }}</p>
  </div>
</template>
