import { Enum } from 'enum-plus'

/** 编辑器右侧设置面板，只有前两项在侧栏显示切换按钮。 */
export const EditorSetting = Enum({
  PAGE: { value: 'pageSetting', label: '页面设置', inSidebar: true },
  MANAGE: { value: 'componentManage', label: '组件管理', inSidebar: true },
  WIDGET: { value: 'componentSetting', label: '组件设置', inSidebar: false }
})

/** 浏览器内独立存储的装修草稿和发布快照，发布页 URL 使用发布快照对应的值。 */
export const PageSnapshot = Enum({
  DRAFT: { value: 'draft', label: '草稿' },
  PUBLISHED: { value: 'published', label: '已发布页面' }
})

/** 通过 URL 的 type 参数选择页面设置配置。 */
export const PageType = Enum({
  DEFAULT: { value: 'default', label: '默认页面' },
  DEMO: { value: 'demo', label: '店铺演示页' }
})
