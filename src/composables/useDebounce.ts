import { ref, watch, type Ref } from 'vue'

/**
 * 回傳一個跟隨來源、但延遲更新的唯讀 ref。
 * 適合搜尋:輸入框即時顯示,實際過濾延遲觸發,減少不必要的運算。
 * @param source 來源 ref(綁定輸入框)
 * @param delay  延遲毫秒數
 */
export function useDebounce<T>(source: Ref<T>, delay = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout>

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  return debounced
}
