<script setup>
const config = defineModel('config', { type: Object, required: true })
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="优惠券名称">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-form-item field="offer" label="优惠文案">
      <a-input
        :model-value="config.offer"
        placeholder="例如 ¥20 或 9 折"
        @update:model-value="config = { ...config, offer: $event }"
      />
    </a-form-item>
    <a-form-item field="terms" label="使用说明">
      <a-input :model-value="config.terms" @update:model-value="config = { ...config, terms: $event }" />
    </a-form-item>
    <a-form-item field="code" label="优惠码" extra="发布页会在当前浏览器记录领取状态，并显示优惠码。">
      <a-input :model-value="config.code" @update:model-value="config = { ...config, code: $event }" />
    </a-form-item>
  </a-form>
</template>
