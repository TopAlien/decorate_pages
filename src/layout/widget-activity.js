import { inject, ref } from 'vue'

/** 渲染器提供编辑状态及已发布页面的类型，供有访客交互的组件使用。 */
export const WIDGET_VIEW = Symbol('widget-view')

/** 访客操作存储键前缀，与装修草稿和发布快照分开保存。 */
const WIDGET_ACTIVITY_STORAGE_PREFIX = 'decorate-pages-widget-activity'

export function useWidgetActivity(widget) {
  const view = inject(WIDGET_VIEW)
  const storageKey = view.publishedPageType && JSON.stringify([
    WIDGET_ACTIVITY_STORAGE_PREFIX,
    location.pathname,
    view.publishedPageType,
    widget.panelItemId,
    widget.id
  ])
  const records = ref([])
  const error = ref('')

  function readRecords() {
    const stored = localStorage.getItem(storageKey)
    if (stored === null) return []

    const savedRecords = JSON.parse(stored)
    if (!Array.isArray(savedRecords) || !savedRecords.every(record => typeof record === 'string')) {
      throw new Error('组件操作记录格式无效')
    }
    return savedRecords
  }

  if (storageKey) {
    try {
      records.value = readRecords()
    } catch {
      error.value = '读取本机记录失败'
    }
  }

  function record(value) {
    if (view.editable) return

    try {
      // 发布页每次操作先读取现有记录，避免覆盖其他标签页已保存的记录。
      const latestRecords = storageKey ? readRecords() : records.value
      const nextRecords = latestRecords.includes(value) ? latestRecords : [...latestRecords, value]
      if (storageKey) localStorage.setItem(storageKey, JSON.stringify(nextRecords))
      records.value = nextRecords
      error.value = ''
    } catch {
      error.value = '保存本机记录失败，请重试'
    }
  }

  return { records, error, record, editable: view.editable }
}
