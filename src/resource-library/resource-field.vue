<script setup>
import { computed, inject } from 'vue'
import { IconClose, IconFile, IconPlus } from '@arco-design/web-vue/es/icon'
import { findBuiltInResource } from './built-in-resources.js'
import { OPEN_RESOURCE_LIBRARY } from './resource-library-context.js'
import ResourceImage from './resource-image.vue'
import { isResourceReference } from './resource-store.js'
import { useResource } from './use-resource.js'

const props = defineProps({ typePrefix: String })
const value = defineModel({ type: String, required: true })
const openLibrary = inject(OPEN_RESOURCE_LIBRARY)
const { resource, error } = useResource(() => value.value)
const sample = computed(() => findBuiltInResource(value.value))
const selectedType = computed(() => resource.value?.file.type ?? sample.value?.type)
const showImage = computed(() => value.value && (
  selectedType.value?.startsWith('image/') || (props.typePrefix === 'image/' && !isResourceReference(value.value))
))
</script>

<template>
  <div class="resource-field">
    <div class="resource-tile">
      <button
        type="button"
        class="resource-target"
        :class="{ 'resource-target--selected': value }"
        :aria-label="value ? '更换资源' : '选择资源'"
        :title="resource?.file.name ?? sample?.name"
        @click="openLibrary({ typePrefix: props.typePrefix, value, onSelect: reference => { value = reference } })"
      >
        <resource-image
          v-if="showImage"
          :src="value"
          :file="resource?.file"
          alt=""
        />
        <icon-file v-else-if="value" aria-hidden="true" />
        <icon-plus v-else aria-hidden="true" />
      </button>
      <button
        v-if="value"
        type="button"
        class="resource-remove"
        title="清除资源"
        aria-label="清除资源"
        @click="value = ''"
      >
        <icon-close aria-hidden="true" />
      </button>
    </div>
    <p v-if="error" class="resource-error" role="status">{{ error }}</p>
  </div>
</template>

<style scoped>
.resource-field {
  width: 100%;
  min-width: 0;
}

.resource-tile {
  position: relative;
  width: min(100%, 100px);
}

.resource-target {
  position: relative;
  display: grid;
  width: 100%;
  aspect-ratio: 1;
  place-items: center;
  overflow: hidden;
  padding: 0;
  border: 1px dashed var(--color-border-3);
  border-radius: 8px;
  background: var(--color-fill-1);
  color: var(--color-text-3);
  font-size: 28px;
  cursor: pointer;
}

.resource-target--selected {
  border-style: solid;
}

.resource-target:hover,
.resource-target:focus-visible {
  border-color: rgb(var(--primary-6));
  color: rgb(var(--primary-6));
}

.resource-target img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.resource-remove {
  position: absolute;
  top: 6px;
  right: 6px;
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgb(0 0 0 / 62%);
  color: white;
  font-size: 14px;
  cursor: pointer;
}

.resource-remove:hover {
  background: rgb(0 0 0 / 82%);
}

.resource-error {
  margin: 6px 0 0;
  color: rgb(var(--danger-6));
}
</style>
