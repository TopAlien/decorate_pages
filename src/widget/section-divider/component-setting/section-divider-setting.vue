<script setup>
import { InputNumber as ArcoInputNumber } from '@arco-design/web-vue'
import '@arco-design/web-vue/es/input-number/style/index.js'

const config = defineModel('config', { type: Object, required: true })
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="label" label="分割文字">
      <a-input
        :model-value="config.label"
        placeholder="留空时显示整条分割线"
        @update:model-value="config = { ...config, label: $event }"
      />
    </a-form-item>
    <a-form-item field="color" label="线条颜色">
      <input
        type="color"
        aria-label="线条颜色"
        :value="config.color"
        @input="config = { ...config, color: $event.target.value }"
      />
    </a-form-item>
    <a-form-item field="thickness" label="线条粗细（px）">
      <arco-input-number
        :model-value="config.thickness"
        :min="1"
        :max="8"
        :precision="0"
        @update:model-value="$event != null && (config = { ...config, thickness: $event })"
      />
    </a-form-item>
    <a-form-item field="spacing" label="上下间距（px）">
      <arco-input-number
        :model-value="config.spacing"
        :min="0"
        :max="48"
        :precision="0"
        @update:model-value="$event != null && (config = { ...config, spacing: $event })"
      />
    </a-form-item>
  </a-form>
</template>
