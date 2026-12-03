<script setup>
import { Textarea as ArcoTextarea } from '@arco-design/web-vue'
import '@arco-design/web-vue/es/textarea/style/index.js'
import WidgetLayoutPicker from '../../../components/widget-layout-picker.vue'
import { StoreIntroLayout } from '../config.js'

const config = defineModel('config', { type: Object, required: true })
</script>

<template>
  <a-form :model="config" layout="vertical">
    <a-form-item field="layout" label="组件布局">
      <WidgetLayoutPicker
        :options="StoreIntroLayout.items"
        :model-value="config.layout ?? StoreIntroLayout.STACKED"
        @update:model-value="config = { ...config, layout: $event }"
      />
    </a-form-item>
    <a-form-item field="title" label="标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-form-item field="image" label="图片地址">
      <a-input :model-value="config.image" @update:model-value="config = { ...config, image: $event }" />
    </a-form-item>
    <a-form-item field="description" label="介绍">
      <ArcoTextarea
        :model-value="config.description"
        @update:model-value="config = { ...config, description: $event }"
      />
    </a-form-item>
  </a-form>
</template>
