<script setup>
import { computed, inject, provide, ref, shallowRef, watch } from 'vue'
import { Message } from '@arco-design/web-vue'
import { IconLocation, IconToBottom, IconToTop } from '@arco-design/web-vue/es/icon'
import pageSettingMap from '../auto-import/page-setting-map.js'
import componentSettingMap from '../auto-import/component-setting-map.js'
import { EditorSetting, PageSnapshot } from '../config/editor-enums.js'
import { panel } from '../config/panel-setting.js'
import { pageConfigSelect } from '../config/page-setting-select.js'
import { readPageSnapshot, writePageSnapshot } from './page-snapshot.js'
import { createWidgetInstance } from './widget-instance.js'
import SettingHeader from './setting/components/header.vue'
import HeaderHandle from './handle/index.vue'
import Panel from './panel/index.vue'
import Render from './render/index.vue'
import ComponentManage from './setting/component-manage.vue'
import ResourceLibrary from '../resource-library/resource-library.vue'
import { OPEN_RESOURCE_LIBRARY, RESOURCE_PREVIEW } from '../resource-library/resource-library-context.js'

const props = defineProps({
  pageType: { type: String, required: true }
})

const pageSettings = pageConfigSelect(props.pageType)
const config = ref(pageSettings.config)
const widgets = ref(pageSettings.initialWidgetIds.map((id, index) => createWidgetInstance(index + 1, id)))
try {
  const draft = readPageSnapshot(props.pageType, PageSnapshot.DRAFT)
  if (draft) {
    config.value = draft.config
    widgets.value = draft.widgets
  }
} catch {
  Message.error('读取草稿失败')
}

let nextWidgetId = widgets.value.reduce((largestId, widget) => Math.max(largestId, widget.id), 0) + 1
const selectedWidgetId = ref(null)
const currentSetting = ref(EditorSetting.PAGE)
const previewVisible = ref(false)
const canvasScroll = ref(null)
const resourceRequest = shallowRef(null)
const { visible: resourcePreviewOpen, open: openResourcePreview } = inject(RESOURCE_PREVIEW)
provide(OPEN_RESOURCE_LIBRARY, request => { resourceRequest.value = request })

const currentWidget = computed(() => widgets.value.find(widget => widget.id === selectedWidgetId.value))
const panelGroups = computed(() => {
  const counts = new Map()
  for (const widget of widgets.value) {
    counts.set(widget.panelItemId, (counts.get(widget.panelItemId) ?? 0) + 1)
  }

  return panel.map(group => ({
    ...group,
    children: group.children.map(item => ({
      ...item,
      currentCount: (item.currentCount ?? 0) + (counts.get(item.id) ?? 0)
    }))
  }))
})
const fullPanelItemIds = computed(() => new Set(
  panelGroups.value.flatMap(group => group.children
    .filter(item => item.maxCount && item.currentCount >= item.maxCount)
    .map(item => item.id))
))

function createWidget(item) {
  return createWidgetInstance(nextWidgetId++, item.id)
}

function selectSetting(setting) {
  currentSetting.value = setting
  if (setting === EditorSetting.PAGE) selectedWidgetId.value = null
}

function selectWidget(id) {
  selectedWidgetId.value = id
  currentSetting.value = EditorSetting.WIDGET
}

function scrollToSelectedWidget() {
  const viewport = canvasScroll.value
  const selected = viewport.querySelector('.widget_item--active')
  if (!selected) return

  const offset = selected.getBoundingClientRect().top - viewport.getBoundingClientRect().top
  viewport.scrollTo({ top: viewport.scrollTop + offset - 12 })
}

watch(selectedWidgetId, id => {
  if (id != null && currentSetting.value === EditorSetting.MANAGE) scrollToSelectedWidget()
}, { flush: 'post' })

function addWidget(item) {
  if (fullPanelItemIds.value.has(item.id)) return
  const widget = createWidget(item)
  widgets.value.push(widget)
  selectWidget(widget.id)
}

function updateCanvasWidgets(nextWidgets) {
  const currentIds = new Set(widgets.value.map(widget => widget.id))
  const addedWidget = nextWidgets.find(widget => !currentIds.has(widget.id))
  if (!addedWidget || !fullPanelItemIds.value.has(addedWidget.panelItemId)) {
    widgets.value = nextWidgets
  }
}

function copyWidget(id) {
  const index = widgets.value.findIndex(widget => widget.id === id)
  if (index === -1) return

  const source = widgets.value[index]
  if (fullPanelItemIds.value.has(source.panelItemId)) return

  // 组件配置沿用草稿的 JSON 结构，复制后保留字段值并断开嵌套对象引用。
  const componentConfig = JSON.parse(JSON.stringify(source.componentConfig))
  const widget = createWidgetInstance(nextWidgetId++, source.panelItemId, componentConfig)
  widgets.value.splice(index + 1, 0, widget)
  if (selectedWidgetId.value === id) selectedWidgetId.value = widget.id
}

function removeWidget(id) {
  widgets.value = widgets.value.filter(widget => widget.id !== id)
  if (selectedWidgetId.value === id) {
    selectedWidgetId.value = null
    if (currentSetting.value === EditorSetting.WIDGET) currentSetting.value = EditorSetting.PAGE
  }
}

function clearWidgets() {
  widgets.value = []
  selectedWidgetId.value = null
}

function saveDraft() {
  try {
    writePageSnapshot(props.pageType, PageSnapshot.DRAFT, config.value, widgets.value)
    Message.success('草稿已保存')
  } catch {
    Message.error('保存草稿失败')
  }
}

function publishPage() {
  try {
    writePageSnapshot(props.pageType, PageSnapshot.PUBLISHED, config.value, widgets.value)
  } catch {
    Message.error('发布失败')
    return
  }

  Message.success('页面已发布')
  const url = new URL(location.href)
  url.searchParams.set('view', PageSnapshot.PUBLISHED)
  window.open(url.href, '_blank', 'noopener')
}
</script>

<template>
  <div class="editor">
    <HeaderHandle
      @open-resource-library="resourceRequest = {}"
      @preview="previewVisible = true"
      @save="saveDraft"
      @publish="publishPage"
    />
    <div class="layout">
      <aside class="layout_panel">
        <Panel :panel="panelGroups" :clone-widget="createWidget" @add-widget="addWidget" />
      </aside>
      <main ref="canvasScroll" class="layout_render">
        <Render
          :widgets="widgets"
          :title="config.title"
          :selected-widget-id="selectedWidgetId"
          :copy-blocked-panel-ids="fullPanelItemIds"
          editable
          @update:widgets="updateCanvasWidgets"
          @select-page="selectSetting(EditorSetting.PAGE)"
          @select-widget="selectWidget"
          @copy-widget="copyWidget"
          @remove-widget="removeWidget"
        />
      </main>

      <a-space class="setting--btns" direction="vertical" size="medium">
        <template v-for="item in EditorSetting.items" :key="item.value">
          <a-button
            v-if="EditorSetting.raw(item.value).inSidebar"
            :type="currentSetting === item.value ? 'primary' : 'secondary'"
            @click="selectSetting(item.value)"
          >
            <template #icon>
              <icon-settings v-if="item.value === EditorSetting.PAGE" />
              <icon-layers v-else />
            </template>
            {{ item.label }}
          </a-button>
        </template>
      </a-space>

      <a-space class="canvas-navigation" direction="vertical" role="group" aria-label="画布导航">
        <a-button long @click="canvasScroll.scrollTo({ top: 0 })">
          <template #icon><icon-to-top aria-hidden="true" /></template>
          到顶部
        </a-button>
        <a-button long @click="canvasScroll.scrollTo({ top: canvasScroll.scrollHeight })">
          <template #icon><icon-to-bottom aria-hidden="true" /></template>
          到底部
        </a-button>
        <a-button long :disabled="!currentWidget" @click="scrollToSelectedWidget">
          <template #icon><icon-location aria-hidden="true" /></template>
          定位选中
        </a-button>
      </a-space>

      <aside class="layout_setting">
        <SettingHeader :title="EditorSetting.label(currentSetting)">
          <template #actions>
            <a-popconfirm
              v-if="currentSetting === EditorSetting.MANAGE && widgets.length"
              content="确认清空全部组件吗？"
              ok-text="清空"
              :ok-button-props="{ status: 'danger' }"
              position="bottom"
              @ok="clearWidgets"
            >
              <a-button type="outline" status="danger" size="small">清空全部</a-button>
            </a-popconfirm>
          </template>
        </SettingHeader>
        <component
          :is="pageSettingMap[pageSettings.component]"
          v-if="currentSetting === EditorSetting.PAGE"
          v-model:config="config"
        />
        <ComponentManage
          v-else-if="currentSetting === EditorSetting.MANAGE"
          v-model:widgets="widgets"
          :selected-widget-id="selectedWidgetId"
          :copy-blocked-panel-ids="fullPanelItemIds"
          @select-widget="selectedWidgetId = $event"
          @copy-widget="copyWidget"
          @remove-widget="removeWidget"
        />
        <component
          :is="componentSettingMap[currentWidget.useComponentName || 'default-setting']"
          v-else-if="currentWidget"
          :key="currentWidget.id"
          v-model:config="currentWidget.componentConfig"
        />
      </aside>
    </div>

    <a-modal
      v-model:visible="previewVisible"
      title="预览"
      role="dialog"
      aria-label="预览"
      aria-modal="true"
      :footer="false"
      :width="440"
      :mask-closable="!resourcePreviewOpen"
      :esc-to-close="!resourcePreviewOpen"
      unmount-on-close
    >
      <Render :widgets="widgets" :title="config.title" />
    </a-modal>
    <ResourceLibrary
      v-if="resourceRequest"
      :type-prefix="resourceRequest.typePrefix"
      :value="resourceRequest.value"
      :selectable="Boolean(resourceRequest.onSelect)"
      :preview-open="resourcePreviewOpen"
      @close="resourceRequest = null"
      @select="resourceRequest.onSelect($event); resourceRequest = null"
      @preview="openResourcePreview"
    />
  </div>
</template>

<style scoped>
.editor {
  min-width: 1366px;
  height: 100dvh;
  display: flex;
  flex-direction: column;
}

.layout {
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
}

.layout_panel {
  width: 280px;
  overflow-y: auto;
  background-color: white;
}

.layout_render {
  flex: 1;
  overflow-y: auto;
}

.layout_setting {
  width: 375px;
  overflow-y: auto;
  padding: 20px;
  box-sizing: border-box;
  background-color: white;
}

.setting--btns {
  position: absolute;
  right: 385px;
  top: 50px;
}

.canvas-navigation {
  position: absolute;
  right: 385px;
  bottom: 16px;
  z-index: 2;
}
</style>
