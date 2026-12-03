<script setup>
import { computed } from 'vue'
import FileAttachment from './components/file-attachment.vue'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
</script>

<template>
  <section class="file-attachments">
    <h2 v-if="config.title">{{ config.title }}</h2>
    <ul v-if="config.files.length" class="attachment-list">
      <li v-for="file in config.files" :key="file.id">
        <file-attachment :source="file.source" />
      </li>
    </ul>
    <p v-else class="empty-attachments">暂无文件</p>
  </section>
</template>

<style scoped>
.file-attachments {
  margin: 0 16px 16px;
  padding: 16px;
  border: 1px solid #dce7df;
  border-radius: 14px;
  background: #f4f8f4;
  color: #254336;
}

.file-attachments h2 {
  margin: 0 0 12px;
  font-size: 17px;
  overflow-wrap: anywhere;
}

.attachment-list {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty-attachments {
  margin: 0;
  font-size: 13px;
}
</style>
