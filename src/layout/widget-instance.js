import { panel } from '../config/panel-setting.js'

const paletteItems = new Map(panel.flatMap(group => group.children.map(item => [item.id, item])))

export function createWidgetInstance(id, panelItemId, componentConfig) {
  const item = paletteItems.get(panelItemId)
  if (!item) throw new Error('页面组件未注册：' + panelItemId)

  const { name, label, icon, useComponentName } = item
  return {
    id,
    panelItemId,
    name,
    label,
    icon,
    useComponentName,
    componentConfig: componentConfig === undefined ? structuredClone(item.componentConfig) : componentConfig
  }
}
