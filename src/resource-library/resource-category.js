import { Enum } from 'enum-plus'

/** 资源库的文件分类。数据文件优先于文档归类，避免 CSV 被 text/ 规则归入文档。 */
export const ResourceCategory = Enum({
  ALL: { value: 'all', label: '全部' },
  IMAGE: { value: 'image', label: '图片', mimePrefix: 'image/' },
  VIDEO: { value: 'video', label: '视频', mimePrefix: 'video/' },
  AUDIO: { value: 'audio', label: '音频', mimePrefix: 'audio/' },
  DOCUMENT: { value: 'document', label: '文档' },
  DATA: { value: 'data', label: '数据' },
  OTHER: { value: 'other', label: '其他' }
})

export function classifyResource({ name, type }) {
  const mediaType = ResourceCategory.findBy('mimePrefix', `${type.split('/')[0]}/`)
  if (mediaType) return mediaType.value

  if (/\.(csv|tsv|json|jsonl|xml|ya?ml|xlsx?|ods)$/i.test(name) || ['text/csv', 'application/json', 'application/xml'].includes(type)) {
    return ResourceCategory.DATA
  }
  if (type.startsWith('text/') || type === 'application/pdf' || /\.(pdf|docx?|odt|rtf|txt|md|pptx?|odp)$/i.test(name)) {
    return ResourceCategory.DOCUMENT
  }
  return ResourceCategory.OTHER
}
