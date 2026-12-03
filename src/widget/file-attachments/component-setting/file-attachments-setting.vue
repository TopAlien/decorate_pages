<script setup>
import ResourceField from '../../../resource-library/resource-field.vue'

const config = defineModel('config', { type: Object, required: true })

function updateAttachment(id, source) {
  const files = source
    ? config.value.files.map(file => file.id === id ? { ...file, source } : file)
    : config.value.files.filter(file => file.id !== id)
  config.value = { ...config.value, files }
}
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-form-item field="files" label="文件">
      <div class="attachment-fields">
        <resource-field
          v-for="file in config.files"
          :key="file.id"
          :model-value="file.source"
          @update:model-value="updateAttachment(file.id, $event)"
        />
        <resource-field
          model-value=""
          @update:model-value="config = {
            ...config,
            files: [...config.files, {
              id: config.files.reduce((largestId, file) => Math.max(largestId, file.id), 0) + 1,
              source: $event
            }]
          }"
        />
      </div>
    </a-form-item>
  </a-form>
</template>

<style scoped>
.attachment-fields {
  display: grid;
  grid-template-columns: repeat(auto-fill, 100px);
  gap: 8px;
  width: 100%;
}
</style>
