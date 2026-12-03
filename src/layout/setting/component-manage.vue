<script setup>
import Draggable from 'vuedraggable'
import WidgetIcon from '../../components/widget-icon.vue'

const props = defineProps({
  copyBlockedPanelIds: { type: Set, required: true },
  selectedWidgetId: Number
})
const widgets = defineModel('widgets', { type: Array, required: true })
const emit = defineEmits(['select-widget', 'copy-widget', 'remove-widget'])
</script>

<template>
  <div>
    <a-empty v-if="widgets.length === 0" description="暂无组件" />
    <Draggable
      v-else
      v-model="widgets"
      item-key="id"
      filter=".component-actions"
      :prevent-on-filter="false"
    >
      <template #item="{ element, index }">
        <div class="component_manage--item" :class="{ 'component-selected': element.id === props.selectedWidgetId }">
          <button
            class="component-select"
            type="button"
            :aria-pressed="element.id === props.selectedWidgetId"
            :aria-label="'选中第 ' + (index + 1) + ' 项 ' + element.label"
            @click="emit('select-widget', element.id)"
          >
            <icon-drag-arrow aria-hidden="true" />
            <span class="component-index">{{ index + 1 }}.</span>
            <WidgetIcon :icon="element.icon" />
            <span class="component-label">{{ element.label }}</span>
          </button>
          <div class="component-actions">
            <a-button
              type="text"
              size="small"
              :disabled="props.copyBlockedPanelIds.has(element.panelItemId)"
              :aria-label="'复制' + element.label"
              @click="emit('copy-widget', element.id)"
            >复制</a-button>
            <a-popconfirm position="left" content="确认删除该组件吗？" @ok="emit('remove-widget', element.id)">
              <a-button
                type="text"
                size="small"
                status="danger"
                class="com_item--delete"
                :aria-label="'删除' + element.label"
              >删除</a-button>
            </a-popconfirm>
          </div>
        </div>
      </template>
    </Draggable>
  </div>
</template>

<style scoped>
.component_manage--item {
  min-height: 55px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 6px 0 0;
  border: 1px dashed var(--color-border-3);
  border-radius: 6px;
  color: var(--color-text-1);
  cursor: move;
  margin-bottom: 12px;
}

.component_manage--item.component-selected {
  border: 1px solid #155bd4;
  background: #f4f7fe;
}

.component-select {
  --widget-icon-size: 26px;
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 53px;
  align-items: center;
  gap: 7px;
  padding: 8px 0 8px 10px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.component-index {
  color: var(--color-text-2);
}

.component-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.component-actions {
  display: flex;
  align-items: center;
}
</style>
