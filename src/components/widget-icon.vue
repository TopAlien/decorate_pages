<script setup>
const props = defineProps({
  icon: { type: [String, Object, Function], required: true }
})
</script>

<template>
  <span class="widget-icon" aria-hidden="true">
    <img v-if="typeof props.icon === 'string'" :src="props.icon" alt="" />
    <component v-else :is="props.icon" />
  </span>
</template>

<style scoped>
.widget-icon {
  display: inline-grid;
  flex: 0 0 auto;
  width: var(--widget-icon-size, 36px);
  height: var(--widget-icon-size, 36px);
  place-items: center;
  overflow: hidden;
  border-radius: 8px;
  background: #eef4fd;
  color: #155bd4;
}

.widget-icon img,
.widget-icon :deep(svg) {
  width: 60%;
  height: 60%;
  object-fit: contain;
}
</style>
