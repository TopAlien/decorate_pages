export function browserPdfPlugin() {
  return {
    name: 'browser-pdf',
    match(file) {
      return file.mimeType === 'application/pdf' || file.extension === 'pdf'
    },
    async render({ file, viewport }) {
      if (!navigator.pdfViewerEnabled) throw new Error('当前浏览器不支持内嵌 PDF，请下载查看。')

      let pdf = file.blob
      if (!pdf) {
        const response = await fetch(file.url)
        if (!response.ok) throw new Error('读取 PDF 失败。')
        pdf = await response.blob()
      }
      if (await pdf.slice(0, 5).text() !== '%PDF-') throw new Error('文件不是有效的 PDF。')

      // 资源由浏览器的 PDF 查看器打开，用明确的 MIME 类型避免将上传内容解释为网页。
      const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }))
      const frame = document.createElement('iframe')
      frame.className = 'resource-pdf-frame'
      frame.title = file.name
      frame.src = url
      viewport.append(frame)

      return {
        destroy() {
          frame.remove()
          URL.revokeObjectURL(url)
        }
      }
    }
  }
}
