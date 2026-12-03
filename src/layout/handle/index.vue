<script setup>
import { IconFolder } from '@arco-design/web-vue/es/icon'

const emit = defineEmits(['open-resource-library', 'preview', 'save', 'publish'])
</script>

<template>
  <div class="handle_collection">
    <a-space size="medium">
      <a-button @click="emit('open-resource-library')">
        <template #icon><icon-folder aria-hidden="true" /></template>
        资源库
      </a-button>
      <a-button @click="emit('preview')">
        <template #icon>
          <icon-mobile />
        </template>
        预览
      </a-button>
      <a-button type="primary" @click="emit('save')">
        <template #icon>
          <icon-save />
        </template>
        保存
      </a-button>
      <a-button type="primary" @click="emit('publish')">
        <template #icon>
          <icon-computer />
        </template>
        发布
      </a-button>
    </a-space>
  </div>
</template>

<style lang="less">
.handle_collection {
  height: 55px;
  width: 100%;
  padding-right: 20px;
  border-bottom: 1px solid #ebedf0;
  display: flex;
  justify-content: right;
  align-items: center;
  background-color: #fff;
  box-sizing: border-box;
  z-index: 10;
}
</style>
