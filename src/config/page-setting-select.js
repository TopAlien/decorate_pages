import { PageType } from './editor-enums.js'
import { STOREFRONT_PANEL } from './storefront-panel.js'

/** 由 type 选择设置表单及其初始字段。 */
export function pageConfigSelect(type) {
  const settings = {
    [PageType.DEFAULT]: {
      config: { title: 'ealien', name: 'default', age: null, gender: '' },
      component: 'default-setting',
      initialWidgetIds: []
    },
    [PageType.DEMO]: {
      config: { title: '山隐器物', name: '山隐器物' },
      component: 'default-setting',
      initialWidgetIds: STOREFRONT_PANEL.children.map(item => item.id)
    }
  }

  return settings[type]
}
