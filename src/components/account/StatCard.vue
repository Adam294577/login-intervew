<script setup lang="ts">
defineProps<{
  /** 統計項目名稱 */
  label: string
  /** 數值 */
  value: number
  /** 數值文字顏色(Tailwind class),預設深灰 */
  accent?: string
}>()
</script>

<template>
  <div class="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
    <p class="text-sm text-gray-400">{{ label }}</p>
    <p class="mt-2 text-3xl font-bold" :class="accent ?? 'text-gray-800'">
      {{ value }}
    </p>
  </div>
</template>
