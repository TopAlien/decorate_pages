<script setup>
import Draggable from 'vuedraggable'
import WidgetIcon from '../../components/widget-icon.vue'

const props = defineProps({
  panel: { type: Array, required: true },
  cloneWidget: { type: Function, required: true }
})
const emit = defineEmits(['add-widget'])
</script>

<template>
  <a-collapse
    class="collapse_slide"
    :default-active-key="props.panel.map(group => group.id)"
    expand-icon-position="right"
  >
    <a-collapse-item
      v-for="group in props.panel"
      :key="group.id"
      :header="group.label"
    >
      <Draggable
        class="panel_group"
        :list="group.children"
        :group="{ name: 'widgets', pull: 'clone', put: false }"
        :sort="false"
        item-key="id"
        handle=".mover"
        :clone="props.cloneWidget"
      >
        <template #item="{ element }">
          <button
            type="button"
            class="slide_item"
            :class="{ mover: !element.maxCount || element.currentCount < element.maxCount }"
            :disabled="!!element.maxCount && element.currentCount >= element.maxCount"
            @click="emit('add-widget', element)"
          >
            <WidgetIcon :icon="element.icon" />
            <span class="panel_label">{{ element.label }}</span>
            <span v-if="element.maxCount" class="select_proportion">
              {{ element.currentCount }}/{{ element.maxCount }}
            </span>
          </button>
        </template>
      </Draggable>
    </a-collapse-item>
  </a-collapse>
</template>

<style>
.collapse_slide.arco-collapse,
.collapse_slide.arco-collapse .arco-collapse-item,
.collapse_slide.arco-collapse .arco-collapse-item-active > .arco-collapse-item-header,
.collapse_slide.arco-collapse .arco-collapse-item-header.arco-collapse-item-header-right {
  border: none;
}
.collapse_slide.arco-collapse .arco-collapse-item-content {
  background-color: white;
  padding: 13px 13px 0;
}

.panel_group {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.slide_item {
  position: relative;
  width: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 9px 4px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  text-align: center;
  font-size: 12px;
  color: #323233;
}

.panel_label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
}

.slide_item:not(:disabled):hover {
  cursor: move;
  color: #155bd4;
  background-color: #f6f8fc;
}

.slide_item:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.select_proportion {
  position: absolute;
  top: 4px;
  right: 5px;
  padding: 0 4px;
  border: 1px solid white;
  border-radius: 8px;
  background: #e8effb;
  color: #3a5c97;
  font-size: 10px;
  line-height: 14px;
  font-variant-numeric: tabular-nums;
}
</style>
