<script setup>
import { computed } from 'vue'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
</script>

<template>
  <div
    class="section-divider"
    :style="{
      '--divider-color': config.color,
      '--divider-width': `${config.thickness}px`,
      paddingBlock: `${config.spacing}px`
    }"
  >
    <template v-if="config.label">
      <span aria-hidden="true" class="divider-line" />
      <span>{{ config.label }}</span>
      <span aria-hidden="true" class="divider-line" />
    </template>
    <hr v-else class="divider-line" />
  </div>
</template>

<style scoped>
.section-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-inline: 16px;
  color: #4d5346;
  font-size: 13px;
  text-align: center;
  overflow-wrap: anywhere;
}

.divider-line {
  flex: 1;
  min-width: 16px;
  margin: 0;
  border: 0;
  border-top: var(--divider-width) solid var(--divider-color);
}
</style>
