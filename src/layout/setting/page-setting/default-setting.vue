<script setup>
const config = defineModel('config', { type: Object, required: true })

/** 页面设置中标题和名称的最大长度，单位为字符。 */
const PAGE_TEXT_MAX_LENGTH = 20
</script>

<template>
  <a-form :model="config" auto-label-width>
    <a-form-item field="title" label="页面标题">
      <a-input
        :model-value="config.title"
        :max-length="PAGE_TEXT_MAX_LENGTH"
        show-word-limit
        @update:model-value="config = { ...config, title: $event }"
      />
    </a-form-item>
    <a-form-item field="name" label="页面名称">
      <a-input
        :model-value="config.name"
        :max-length="PAGE_TEXT_MAX_LENGTH"
        show-word-limit
        @update:model-value="config = { ...config, name: $event }"
      />
    </a-form-item>
  </a-form>
</template>
