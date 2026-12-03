<script setup>
const config = defineModel('config', { type: Object, required: true })
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="签到标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-form-item field="description" label="签到说明" extra="按访客设备的本地日期计算，每天可签到一次。">
      <a-input
        :model-value="config.description"
        @update:model-value="config = { ...config, description: $event }"
      />
    </a-form-item>
  </a-form>
</template>
