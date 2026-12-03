/** 编辑器提供的资源库入口，设置表单通过它打开同一个选择弹窗。 */
export const OPEN_RESOURCE_LIBRARY = Symbol('open-resource-library')

/** 应用提供的通用预览入口，编辑器和独立发布页共用同一个弹窗。 */
export const RESOURCE_PREVIEW = Symbol('resource-preview')
