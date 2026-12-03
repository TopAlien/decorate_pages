<script setup>
import { computed, onMounted, ref, shallowRef, useId } from 'vue'
import { IconFile, IconFileAudio, IconFilePdf, IconFileVideo, IconUpload, IconZoomIn } from '@arco-design/web-vue/es/icon'
import { BUILT_IN_RESOURCES } from './built-in-resources.js'
import { classifyResource, ResourceCategory } from './resource-category.js'
import ResourceImage from './resource-image.vue'
import { listResources, resourceReference, uploadResources } from './resource-store.js'

const props = defineProps({
  typePrefix: String,
  value: String,
  selectable: Boolean,
  previewOpen: Boolean
})
const emit = defineEmits(['close', 'select', 'preview'])
const fileInput = ref(null)
const resources = shallowRef([])
const query = ref('')
const loading = ref(true)
const uploading = ref(false)
const error = ref('')
const notice = ref('')
const resourceIcons = { audio: IconFileAudio, video: IconFileVideo, 'application/pdf': IconFilePdf }
const restrictedCategory = props.typePrefix && ResourceCategory.findBy('mimePrefix', props.typePrefix)
const categories = restrictedCategory ? [restrictedCategory] : ResourceCategory.items
const activeCategory = ref(restrictedCategory ? restrictedCategory.value : ResourceCategory.ALL)
const categoryId = useId()
const matchingResources = computed(() => {
  const search = query.value.trim().toLocaleLowerCase()
  return [...resources.value, ...BUILT_IN_RESOURCES].filter(resource => (
    (!props.typePrefix || resource.type.startsWith(props.typePrefix)) &&
    (activeCategory.value === ResourceCategory.ALL || classifyResource(resource) === activeCategory.value) &&
    resource.name.toLocaleLowerCase().includes(search)
  ))
})

function navigateCategories(event) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

  event.preventDefault()
  const currentIndex = categories.findIndex(category => category.value === activeCategory.value)
  const direction = event.key === 'ArrowLeft' ? -1 : 1
  const index = (currentIndex + direction + categories.length) % categories.length
  activeCategory.value = categories[index].value
  event.currentTarget.children[index].focus()
}

async function loadResources() {
  loading.value = true
  try {
    resources.value = (await listResources()).reverse().map(({ id, file }) => ({
      value: resourceReference(id),
      name: file.name,
      type: file.type,
      file
    }))
  } catch {
    error.value = '无法读取本机资源库，请重试。'
  } finally {
    loading.value = false
  }
}

onMounted(loadResources)

async function upload(event) {
  const files = Array.from(event.target.files)
  event.target.value = ''
  if (!files.length || uploading.value) return

  error.value = ''
  notice.value = ''
  if (props.typePrefix && files.some(file => !file.type.startsWith(props.typePrefix))) {
    error.value = '选中的文件包含此字段不支持的类型，请重新选择。'
    return
  }

  uploading.value = true
  try {
    await uploadResources(files)
    if (activeCategory.value !== ResourceCategory.ALL && files.some(file => classifyResource(file) !== activeCategory.value)) {
      activeCategory.value = ResourceCategory.ALL
    }
    query.value = ''
    notice.value = `已上传 ${files.length} 个文件。`
    await loadResources()
  } catch {
    error.value = '上传失败，请确认浏览器可用存储空间后重试。'
  } finally {
    uploading.value = false
  }
}
</script>

<template>
  <a-modal
    :visible="true"
    :title="props.selectable ? '从资源库选择' : '资源库'"
    :aria-label="props.selectable ? '从资源库选择' : '资源库'"
    role="dialog"
    aria-modal="true"
    :footer="false"
    :width="720"
    :closable="!uploading"
    :mask-closable="!uploading && !props.previewOpen"
    :esc-to-close="!uploading && !props.previewOpen"
    @cancel="emit('close')"
  >
    <div class="library-toolbar">
      <a-input v-model="query" placeholder="搜索文件名" aria-label="搜索文件名" allow-clear />
      <a-button type="primary" :loading="uploading" :disabled="loading" @click="fileInput.click()">
        <template #icon><icon-upload aria-hidden="true" /></template>
        上传文件
      </a-button>
      <input
        ref="fileInput"
        type="file"
        multiple
        hidden
        :accept="props.typePrefix ? `${props.typePrefix}*` : undefined"
        @change="upload"
      />
    </div>
    <p v-if="error" class="library-error" role="alert">{{ error }}</p>
    <p v-if="notice" class="library-message" role="status">{{ notice }}</p>
    <div class="resource-tabs" role="tablist" aria-label="资源分类" @keydown="navigateCategories">
      <button
        v-for="category in categories"
        :id="`${categoryId}-${category.value}`"
        :key="category.value"
        type="button"
        role="tab"
        :aria-selected="activeCategory === category.value"
        :aria-controls="`${categoryId}-panel`"
        :tabindex="activeCategory === category.value ? 0 : -1"
        @click="activeCategory = category.value"
      >
        {{ category.label }}
      </button>
    </div>
    <div :id="`${categoryId}-panel`" role="tabpanel" :aria-labelledby="`${categoryId}-${activeCategory}`">
      <p v-if="loading" class="library-message" role="status">正在读取资源库…</p>
      <p v-else-if="!matchingResources.length && !error" class="library-message">
        {{ query.trim() ? '没有匹配的文件。' : '该分类暂无资源。' }}
      </p>
      <ul v-else-if="matchingResources.length" class="resource-grid" aria-label="资源文件">
        <li v-for="resource in matchingResources" :key="resource.value" class="resource-tile">
          <button
            type="button"
            class="resource-card"
            :title="resource.name"
            :aria-label="`${props.selectable ? '选用' : '预览'} ${resource.name}`"
            :aria-pressed="props.selectable ? props.value === resource.value : undefined"
            :disabled="uploading"
            @click="props.selectable ? emit('select', resource.value) : emit('preview', resource)"
          >
            <resource-image
              v-if="resource.type.startsWith('image/')"
              :src="resource.src"
              :file="resource.file"
              alt=""
              loading="lazy"
            />
            <span v-else class="resource-file">
              <component :is="resourceIcons[resource.type] ?? resourceIcons[resource.type.split('/')[0]] ?? IconFile" aria-hidden="true" />
              <span class="resource-name">{{ resource.name }}</span>
            </span>
          </button>
          <button
            v-if="props.selectable"
            type="button"
            class="resource-zoom"
            :title="`预览 ${resource.name}`"
            :aria-label="`预览 ${resource.name}`"
            :disabled="uploading"
            @click="emit('preview', resource)"
          >
            <icon-zoom-in aria-hidden="true" />
          </button>
        </li>
      </ul>
    </div>
    <p class="library-scope">
      上传文件保存在当前浏览器，同站点的装修页面都可使用。OpenMoji 示例采用
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>。
    </p>
  </a-modal>
</template>

<style scoped>
.library-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.library-toolbar :deep(.arco-input-wrapper) {
  flex: 1;
  min-width: 0;
}

.library-toolbar :deep(.arco-btn) {
  flex: none;
}

.library-message,
.library-error,
.library-scope {
  margin: 12px 0;
  color: var(--color-text-2);
}

.library-error {
  color: rgb(var(--danger-6));
}

.library-scope {
  margin-bottom: 0;
  font-size: 13px;
}

.resource-tabs {
  display: flex;
  gap: 10px;
  margin: 12px 0;
  overflow-x: auto;
  border-bottom: 1px solid var(--color-border-2);
}

.resource-tabs button {
  flex: none;
  padding: 10px 10px 8px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--color-text-2);
  font: inherit;
  cursor: pointer;
}

.resource-tabs button[aria-selected='true'] {
  border-bottom-color: rgb(var(--primary-6));
  color: rgb(var(--primary-6));
  font-weight: 600;
}

.resource-tabs button:focus-visible {
  outline: 2px solid rgb(var(--primary-6));
  outline-offset: -2px;
}

.resource-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr));
  gap: 12px;
  max-height: 55vh;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
}

.resource-tile,
.resource-card {
  position: relative;
}

.resource-card {
  display: grid;
  width: 100%;
  aspect-ratio: 4 / 3;
  place-items: center;
  overflow: hidden;
  padding: 0;
  border: 2px solid var(--color-border-2);
  border-radius: 8px;
  background: var(--color-fill-2);
  color: var(--color-text-1);
  cursor: pointer;
}

.resource-card:hover,
.resource-card[aria-pressed='true'] {
  border-color: rgb(var(--primary-6));
}

.resource-card[aria-pressed='true'] {
  background: rgb(var(--primary-1));
}

.resource-card:focus-visible {
  outline: 2px solid rgb(var(--primary-6));
  outline-offset: -4px;
}

.resource-card img {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 8px;
  object-fit: contain;
}

.resource-zoom {
  position: absolute;
  top: 6px;
  right: 6px;
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  padding: 0;
  border: 1px solid var(--color-border-2);
  border-radius: 6px;
  background: var(--color-bg-2);
  color: var(--color-text-1);
  font-size: 18px;
  cursor: zoom-in;
}

@media (hover: hover) and (pointer: fine) {
  .resource-tile:not(:hover):not(:focus-within) .resource-zoom {
    opacity: 0;
  }
}

.resource-file {
  display: grid;
  width: calc(100% - 16px);
  justify-items: center;
  gap: 6px;
  font-size: 24px;
}

.resource-name {
  width: 100%;
  overflow: hidden;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
