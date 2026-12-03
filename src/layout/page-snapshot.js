import { createWidgetInstance } from './widget-instance.js'

/** 浏览器存储键前缀，后缀按部署路径、页面类型和快照用途区分。 */
const PAGE_STORAGE_PREFIX = 'decorate-pages'

function pageStorageKey(pageType, snapshot) {
  return JSON.stringify([PAGE_STORAGE_PREFIX, location.pathname, pageType, snapshot])
}

export function readPageSnapshot(pageType, snapshot) {
  const data = localStorage.getItem(pageStorageKey(pageType, snapshot))
  if (data === null) return null

  const { config, widgets } = JSON.parse(data)
  if (!config || typeof config !== 'object' || !Array.isArray(widgets)) {
    throw new Error('页面快照格式无效')
  }

  return {
    config,
    widgets: widgets.map(({ id, panelItemId, componentConfig }) => createWidgetInstance(id, panelItemId, componentConfig))
  }
}

export function writePageSnapshot(pageType, snapshot, config, widgets) {
  const data = {
    config,
    // 组件类型和图片来自注册表，快照只需要保存稳定标识、实例配置和顺序。
    widgets: widgets.map(({ id, panelItemId, componentConfig }) => ({ id, panelItemId, componentConfig }))
  }

  localStorage.setItem(pageStorageKey(pageType, snapshot), JSON.stringify(data))
}
