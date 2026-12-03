<script setup>
import { provide, ref, watch } from 'vue'
import Draggable from 'vuedraggable'
import { IconCopy, IconDelete } from '@arco-design/web-vue/es/icon'
import PhoneView from '../../components/phone-view.vue'
import renderComponentsMap from '../../auto-import/render-components-map.js'
import { WIDGET_VIEW } from '../widget-activity.js'

const props = defineProps({
  title: { type: String, default: '' },
  selectedWidgetId: Number,
  copyBlockedPanelIds: { type: Set, default: () => new Set() },
  followSelection: Boolean,
  editable: Boolean,
  publishedPageType: String
})
provide(WIDGET_VIEW, props)
const widgets = defineModel('widgets', { type: Array, required: true })
const emit = defineEmits(['select-page', 'select-widget', 'copy-widget', 'remove-widget'])
const canvas = ref(null)

watch(() => props.selectedWidgetId, id => {
  if (props.followSelection && id != null) {
    canvas.value?.querySelector('.widget_item--active')?.scrollIntoView({ block: 'start', inline: 'nearest' })
  }
}, { flush: 'post' })
</script>

<template>
  <div ref="canvas" class="render_wrap" :class="{ 'render-wrap--editable': props.editable }">
    <PhoneView>
      <component
        :is="props.editable ? 'button' : 'div'"
        :type="props.editable ? 'button' : undefined"
        class="render_header"
        @click="props.editable && emit('select-page')"
      >
        <span>{{ props.title || '页面标题' }}</span>
      </component>
      <Draggable
        v-if="props.editable"
        v-model="widgets"
        class="widget_dragWrap"
        item-key="id"
        direction="vertical"
        ghost-class="widget-drop-preview"
        filter="button, a, input, select, textarea, [contenteditable]"
        :prevent-on-filter="false"
        :delay="180"
        :delay-on-touch-only="true"
        :touch-start-threshold="4"
        :group="{ name: 'widgets', pull: false, put: true }"
      >
        <template #item="{ element }">
          <div
            class="widget_item"
            :class="{ 'widget_item--active': element.id === props.selectedWidgetId }"
            @click="emit('select-widget', element.id)"
          >
            <component :is="renderComponentsMap[element.name]" :widget="element" />
            <div class="widget-meta">
              <div class="widget_label" :title="element.label">{{ element.label }}</div>
              <div
                v-if="element.id === props.selectedWidgetId"
                class="widget-actions"
                role="group"
                :aria-label="element.label + '操作'"
                @click.stop
              >
                <a-button
                  type="text"
                  size="mini"
                  aria-label="复制"
                  title="复制"
                  :disabled="props.copyBlockedPanelIds.has(element.panelItemId)"
                  @click="emit('copy-widget', element.id)"
                >
                  <template #icon><IconCopy aria-hidden="true" /></template>
                </a-button>
                <a-popconfirm content="确认删除该组件吗？" position="bottom" @ok="emit('remove-widget', element.id)">
                  <a-button type="text" size="mini" status="danger" aria-label="删除" title="删除">
                    <template #icon><IconDelete aria-hidden="true" /></template>
                  </a-button>
                </a-popconfirm>
              </div>
            </div>
          </div>
        </template>
      </Draggable>
      <div v-else class="widget_dragWrap">
        <div v-for="widget in widgets" :key="widget.id" class="widget_item">
          <component :is="renderComponentsMap[widget.name]" :widget="widget" />
        </div>
      </div>
    </PhoneView>
  </div>
</template>

<style scoped>
.widget_dragWrap {
  min-height: 602px;
}

.widget_item {
  position: relative;
  display: flow-root;
}

.render-wrap--editable .widget_item {
  cursor: grab;
}

.render-wrap--editable .widget_item:hover {
  outline: 1px dashed #155bd4;
}

.render-wrap--editable .widget_item.widget_item--active {
  outline: 2px solid #155bd4;
  z-index: 1;
}

.widget_item.widget-drop-preview {
  outline: 2px dashed #155bd4;
  opacity: 0.45;
}

.render_wrap {
  padding: 20px 0;
}

.render-wrap--editable {
  padding-right: 56px;
}

.render_header {
  position: absolute;
  top: 28px;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  width: 100%;
  height: 35px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: center;
}

.render_header span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

button.render_header {
  cursor: pointer;
}

.widget-meta {
  position: absolute;
  top: 0;
  left: calc(100% + 8px);
  width: 64px;
  box-sizing: border-box;
  border: 1px solid transparent;
  border-radius: 6px;
  background-color: white;
}

.widget_item--active .widget-meta {
  border-color: var(--color-border-2);
  box-shadow: 0 2px 6px rgb(0 0 0 / 6%);
}

.widget_label {
  padding: 0 4px;
  font-size: 12px;
  line-height: 24px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.widget-actions {
  display: flex;
  justify-content: center;
  gap: 2px;
  padding: 2px 0;
  border-top: 1px solid var(--color-border-2);
}

.widget-actions :deep(.arco-btn) {
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 5px;
}
</style>
