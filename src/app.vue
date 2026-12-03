<script setup>
import { computed, defineAsyncComponent, provide, shallowRef } from 'vue'
import Layout from './layout/index.vue'
import Render from './layout/render/index.vue'
import { PageSnapshot, PageType } from './config/editor-enums.js'
import { readPageSnapshot } from './layout/page-snapshot.js'
import { RESOURCE_PREVIEW } from './resource-library/resource-library-context.js'

const ResourcePreview = defineAsyncComponent(() => import('./resource-library/resource-preview.vue'))
const resourcePreview = shallowRef(null)
provide(RESOURCE_PREVIEW, {
  visible: computed(() => Boolean(resourcePreview.value)),
  open: resource => { resourcePreview.value = resource }
})

const query = new URLSearchParams(location.search)
const requestedType = query.get('type')
const pageType = PageType.values.includes(requestedType) ? requestedType : PageType.DEFAULT
const isPublished = query.get('view') === PageSnapshot.PUBLISHED

let publishedPage
let publishedError
if (isPublished) {
  try {
    publishedPage = readPageSnapshot(pageType, PageSnapshot.PUBLISHED)
  } catch {
    publishedError = '读取发布页面失败'
  }
  if (publishedPage) document.title = publishedPage.config.title || '页面标题'
}
</script>

<template>
  <Layout v-if="!isPublished" :page-type="pageType" />
  <Render
    v-else-if="publishedPage"
    :widgets="publishedPage.widgets"
    :title="publishedPage.config.title"
    :published-page-type="pageType"
  />
  <a-empty v-else :description="publishedError || '暂无发布页面'" />
  <ResourcePreview v-if="resourcePreview" :resource="resourcePreview" @close="resourcePreview = null" />
</template>

<style>
body {
  margin: 0;
  background-color: #f7f8fa;
}
</style>
