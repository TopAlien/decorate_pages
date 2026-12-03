<script setup>
import { computed, inject } from 'vue'
import { IconFile, IconRight } from '@arco-design/web-vue/es/icon'
import { findBuiltInResource } from '../../../resource-library/built-in-resources.js'
import { RESOURCE_PREVIEW } from '../../../resource-library/resource-library-context.js'
import ResourceImage from '../../../resource-library/resource-image.vue'
import { useResource } from '../../../resource-library/use-resource.js'

const props = defineProps({ source: { type: String, required: true } })
const { open } = inject(RESOURCE_PREVIEW)
const { resource, error } = useResource(() => props.source)
const attachment = computed(() => {
  const file = resource.value?.file
  return file ? { file, name: file.name, type: file.type } : findBuiltInResource(props.source)
})
</script>

<template>
  <button
    v-if="attachment"
    type="button"
    class="file-attachment"
    :aria-label="`预览 ${attachment.name}`"
    @click.stop="open(attachment)"
  >
    <span class="file-thumbnail">
      <resource-image
        v-if="attachment.type.startsWith('image/')"
        :src="source"
        :file="attachment.file"
        alt=""
      />
      <icon-file v-else aria-hidden="true" />
    </span>
    <span class="file-name" :title="attachment.name">{{ attachment.name }}</span>
    <icon-right aria-hidden="true" class="file-arrow" />
  </button>
  <p v-else class="file-status" role="status">{{ error || '正在读取文件…' }}</p>
</template>

<style scoped>
.file-attachment {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 48px;
  padding: 6px 10px;
  border: 1px solid #e3e8e5;
  border-radius: 8px;
  background: white;
  color: #254336;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.file-attachment:hover {
  border-color: #7e9d8c;
}

.file-thumbnail {
  display: grid;
  flex: none;
  width: 34px;
  height: 34px;
  place-items: center;
  overflow: hidden;
  border-radius: 6px;
  background: #edf3ef;
}

.file-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.file-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-arrow {
  flex: none;
  color: #527465;
}

.file-status {
  margin: 0;
  padding: 8px;
  font-size: 13px;
}
</style>
