<script setup>
const props = defineProps({
  options: { type: Array, required: true }
})
const layout = defineModel({ type: String, required: true })
</script>

<template>
  <div class="layout-options" role="group" aria-label="组件布局">
    <button
      v-for="item in props.options"
      :key="item.value"
      type="button"
      :aria-pressed="layout === item.value"
      @click="layout = item.value"
    >{{ item.label }}</button>
  </div>
</template>

<style scoped>
.layout-options {
  display: flex;
  gap: 8px;
  width: 100%;
}

.layout-options button {
  flex: 1;
  min-height: 34px;
  padding: 5px 8px;
  border: 1px solid var(--color-border-2);
  border-radius: 5px;
  background: var(--color-bg-2);
  color: var(--color-text-1);
  font: inherit;
  cursor: pointer;
}

.layout-options button[aria-pressed="true"] {
  border-color: #155bd4;
  background: #eef4fd;
  color: #155bd4;
  font-weight: 600;
}
</style>
