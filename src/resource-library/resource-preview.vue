<script setup>
import { ref, watch } from 'vue'
import { audioPlugin, createViewer, fallbackPlugin, imagePlugin, textPlugin, videoPlugin } from '@open-file-viewer/core'
import '@open-file-viewer/core/style.css'
import { browserPdfPlugin } from './browser-pdf-plugin.js'

const props = defineProps({ resource: { type: Object, required: true } })
const emit = defineEmits(['close'])
const container = ref(null)

watch(container, (element, _previous, onCleanup) => {
  if (!element) return

  const { name, file, src, type } = props.resource
  const isPdf = type === 'application/pdf' || /\.pdf$/i.test(name)
  const viewer = createViewer({
    container: element,
    file: file ?? src,
    fileName: name,
    mimeType: type,
    width: '100%',
    height: 'min(60vh, 600px)',
    fit: 'contain',
    locale: 'zh-CN',
    toolbar: { download: true, zoom: !isPdf, rotate: !isPdf, search: !isPdf },
    plugins: [imagePlugin(), browserPdfPlugin(), videoPlugin(), audioPlugin(), textPlugin(), fallbackPlugin()]
  })
  onCleanup(() => viewer.destroy())
})
</script>

<template>
  <a-modal
    :visible="true"
    :title="props.resource.name"
    :width="820"
    :footer="false"
    role="dialog"
    aria-label="资源预览"
    aria-modal="true"
    @cancel="emit('close')"
  >
    <div ref="container" class="resource-preview" />
    <div v-if="props.resource.source" class="preview-footer">
      <a :href="props.resource.source" target="_blank" rel="noopener noreferrer">OpenMoji 原始素材</a>
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>
    </div>
  </a-modal>
</template>

<style scoped>
.resource-preview {
  min-height: min(60vh, 600px);
}

.resource-preview :deep(.resource-pdf-frame) {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.preview-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}
</style>
