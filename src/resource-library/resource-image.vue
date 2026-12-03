<script setup>
import { computed, ref, watch } from 'vue'
import { findBuiltInResource } from './built-in-resources.js'
import { isResourceReference } from './resource-store.js'
import { useResource } from './use-resource.js'

const props = defineProps({ src: String, file: Blob })
const { resource, error } = useResource(() => props.file ? undefined : props.src)
const imageFile = computed(() => props.file ?? resource.value?.file)
const objectUrl = ref()
const imageSource = computed(() => {
  if (props.file || isResourceReference(props.src)) return objectUrl.value
  const sample = findBuiltInResource(props.src)
  return sample ? sample.src : props.src
})

watch(imageFile, (file, _previous, onCleanup) => {
  objectUrl.value = undefined
  if (!file) return

  const href = URL.createObjectURL(file)
  objectUrl.value = href
  // URL 只在当前图片实例中有效，切换资源或卸载时释放。
  onCleanup(() => URL.revokeObjectURL(href))
}, { immediate: true })
</script>

<template>
  <img :src="imageSource" :title="error || undefined" :aria-label="error || undefined" />
</template>
