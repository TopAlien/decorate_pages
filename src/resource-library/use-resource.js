import { ref, shallowRef, watch } from 'vue'
import { isResourceReference, readResource } from './resource-store.js'

export function useResource(reference) {
  const resource = shallowRef()
  const error = ref('')

  watch(reference, async (value, _previous, onCleanup) => {
    resource.value = undefined
    error.value = ''
    if (!isResourceReference(value)) return

    let current = true
    onCleanup(() => { current = false })
    try {
      const record = await readResource(value)
      if (!current) return
      if (record) resource.value = record
      else error.value = '当前浏览器没有该资源'
    } catch {
      if (current) error.value = '读取资源失败'
    }
  }, { immediate: true })

  return { resource, error }
}
