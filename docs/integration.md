# 装修编辑器对接文档

## 代码入口

| 职责 | 入口 |
| --- | --- |
| 读取 URL 参数，进入编辑器或发布页 | [src/app.vue](../src/app.vue) |
| 编辑状态、组件实例、预览与发布操作 | [src/layout/index.vue](../src/layout/index.vue) |
| 左侧组件注册表 | [src/config/panel-setting.js](../src/config/panel-setting.js) |
| 设置面板、快照用途与页面类型枚举 | [src/config/editor-enums.js](../src/config/editor-enums.js) |
| 页面类型与设置表单映射 | [src/config/page-setting-select.js](../src/config/page-setting-select.js) |
| 草稿与发布快照读写 | [src/layout/page-snapshot.js](../src/layout/page-snapshot.js) |
| Arco 组件、图标与样式注册 | [src/main.js](../src/main.js) |

## 新增装修组件

### 开发前准备

- 确定组件名称、图标、所属分组、页面内的数量上限，以及一个全局唯一且稳定的注册 ID。
- 列清楚展示字段、可编辑字段、字段类型和初始值。需要接接口时，先确认字段来源、空值约定和需要保存的业务标识。
- 确定组件在画布、预览和发布页上的展示与交互，以及是否需要独立设置表单。

### 接入步骤

1. 在 `src/widget/` 下新建短横线命名的目录和 `index.vue`。画布、预览和发布页共用这个渲染入口。[渲染组件映射](../src/auto-import/render-components-map.js)
2. 需要独立设置表单时，在组件目录的 `component-setting/` 下新建表单。表单文件名在所有装修组件中保持唯一。[组件表单映射](../src/auto-import/component-setting-map.js)
3. 在目标分组的 `children` 中注册组件。基础组件和业务组件在 `panel-setting.js` 中登记，店铺组件分组在 `storefront-panel.js` 中维护。[组件注册表](../src/config/panel-setting.js) · [店铺组件注册](../src/config/storefront-panel.js)

### 组件固定范式

以下以「活动横幅」为例。`index.vue` 是固定入口，`component-setting/` 在需要独立表单时创建。

```text
src/widget/promo-banner/
├── index.vue
└── component-setting/
    └── promo-banner-setting.vue
```

**渲染入口 `index.vue`** 在顶部的 `<script setup>` 中声明必传的 `widget`，从 `widget.componentConfig` 读取字段。现有实现可参考图文介绍的渲染组件。[图文介绍渲染组件](../src/widget/store-intro/index.vue)

```vue
<script setup>
const props = defineProps({
  widget: { type: Object, required: true }
})
</script>

<template>
  <section class="promo-banner">{{ props.widget.componentConfig.title }}</section>
</template>
```

**设置表单 `promo-banner-setting.vue`** 通过 `defineModel('config', …)` 对接编辑器的 `v-model:config`。更新时替换配置对象并保留其余字段。[图文介绍设置表单](../src/widget/store-intro/component-setting/store-intro-setting.vue)

```vue
<script setup>
const config = defineModel('config', { type: Object, required: true })
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="标题">
      <a-input
        :model-value="config.title"
        @update:model-value="config = { ...config, title: $event }"
      />
    </a-form-item>
  </a-form>
</template>
```

**组件注册项** 将下方对象加入基础组件分组的 `children`。使用示例图标时，在注册文件顶部导入 `markRaw` 和 `IconImage`。

```js
import { markRaw } from 'vue'
import { IconImage } from '@arco-design/web-vue/es/icon'
```

```js
{
  id: '1-5',
  label: '活动横幅',
  icon: markRaw(IconImage),
  name: 'promo-banner',
  useComponentName: 'promo-banner-setting',
  componentConfig: { title: '活动横幅' },
  maxCount: 1
}
```

| 字段 | 约定 |
| --- | --- |
| `id` | 注册项的稳定标识，现有条目使用「分组 ID-条目 ID」，必须全局唯一。快照通过它恢复组件。 |
| `label` / `icon` | 组件面板和管理列表使用的名称与图标。图标可使用模块导入的图片地址或通过 `markRaw` 注册的 Vue 图标组件。 |
| `name` | `src/widget/` 下的目录名，该目录包含 `index.vue`。 |
| `useComponentName` | 设置表单的文件名，不含 `.vue`。设置表单名在项目内保持唯一。为空时使用默认组件设置。 |
| `componentConfig` | 实例的初始配置。组件没有可配置字段时填写 `{}`。编辑器在添加实例时复制它，配置值须可结构化克隆并可用 JSON 序列化。 |
| `maxCount` | 当前注册项在同一页面内的最大实例数，省略或填 `0` 表示不限。 |
| `currentCount` | 可选的初始占用数。界面显示值由初始占用数加当前画布实例数得出。 |

运行时的 `widget.id` 是画布实例的数字 ID，`widget.panelItemId` 是上表的注册项 ID。同一注册项可产生多个各自可编辑、排序和删除的实例。

Vite 按目录自动收集渲染组件和设置表单。使用短横线命名目录和文件，`name` 对应组件目录名，`useComponentName` 对应表单文件名（去掉 `.vue`）。需要全局使用尚未注册的 Arco 组件时，补充对应的注册和样式。[Arco 注册入口](../src/main.js)

### 开发后自查

- 从左侧点击或拖入组件，核对初始内容、设置表单和实时渲染。省略独立表单时，确认右侧显示默认组件设置。
- 组件允许多个实例时，复制一个实例并分别修改，确认配置独立。设有数量上限时，确认达到上限后无法继续添加或复制。
- 保存草稿并刷新，确认配置与顺序恢复。预览并发布，核对发布页上的显示和交互。已有组件修改字段结构时，同时验证旧草稿和发布快照。

### 文件选择规范

页面和组件设置中的文件字段统一使用 `resource-field.vue`。图片字段传 `type-prefix="image/"`，其他只接受单类媒体的字段传对应 MIME 前缀。允许所有文件时省略此前缀。表单使用 `layout="horizontal" auto-label-width` 保持标签和控件同行。[资源字段组件](../src/resource-library/resource-field.vue)

```vue
<a-form-item field="image" label="图片">
  <resource-field
    type-prefix="image/"
    :model-value="config.image"
    @update:model-value="config = { ...config, image: $event }"
  />
</a-form-item>
```

图片渲染使用 `resource-image.vue`，支持现有图片地址、`resource:` 开头的上传文件引用与 `sample:` 开头的内置素材引用。上传文件保存在 IndexedDB，内置素材随应用构建，配置、草稿和发布快照都只保存引用字符串。其他上传文件可用 `readResource` 按引用读取。[资源图片组件](../src/resource-library/resource-image.vue) · [资源存储](../src/resource-library/resource-store.js)

### 内置素材来源

茶杯、热咖啡、礼盒、快递包裹、盆栽和日历均由 OpenMoji 设计，采用 16.0.0 版本的原始 SVG，图片内容未经修改。素材采用 CC BY-SA 4.0，资源库中可以查看每张图的原始文件。[OpenMoji](https://openmoji.org/) · [许可条款](https://creativecommons.org/licenses/by-sa/4.0/)

门店提示音（WAV）、封面短片（WebM）、公告（TXT）、商品清单（CSV）、门店配置（JSON）和门店开放指南（PDF）是本项目制作的示例文件。[素材清单](../src/resource-library/built-in-resources.js)

## 新增页面配置

### 开发前准备

- 确定 URL 中稳定的 `type` 值和页面类型说明。草稿与发布快照按类型存储，已使用的 `type` 变更时需要考虑数据迁移。
- 确定页面标题、名称、额外配置字段及其初始值，判断现有表单能否覆盖这些字段。
- 确定首次打开时需要预置哪些组件及其顺序，记录每个组件的注册项 ID。各页面类型共用左侧组件列表，预置清单只用于初始化画布。

### 接入步骤

1. 在 `PageType` 中登记新类型。入口通过该枚举识别 URL 中的 `type`，省略 `type` 或传入枚举中不存在的值时打开默认页面。[页面类型枚举](../src/config/editor-enums.js) · [页面入口](../src/app.vue)
2. 在 `pageConfigSelect` 的 `settings` 中以该枚举值为键，登记初始字段、表单名和预置组件。[设置表单映射](../src/config/page-setting-select.js)
3. 只需编辑标题和名称时，复用 `default-setting.vue`。需要额外字段时，在 `src/layout/setting/page-setting/` 下新建独立表单。两种写法共用现有编辑器和发布入口。[默认页面表单](../src/layout/setting/page-setting/default-setting.vue) · [页面表单映射](../src/auto-import/page-setting-map.js)

### 页面配置固定范式

以下以「活动首页」（`?type=activity-home`）为例。

```text
src/
├── config/
│   ├── editor-enums.js
│   └── page-setting-select.js
└── layout/setting/page-setting/
    └── activity-home-setting.vue
```

**页面类型** 在 `editor-enums.js` 的 `PageType` 中加入以下枚举项。URL 中的 `type` 使用 `value`。

```js
ACTIVITY_HOME: { value: 'activity-home', label: '活动首页' }
```

**页面配置** 在 `page-setting-select.js` 的 `settings` 中加入以下配置项。

```js
[PageType.ACTIVITY_HOME]: {
  config: { title: '活动首页', name: 'activity-home', subtitle: '本周活动' },
  component: 'activity-home-setting',
  initialWidgetIds: ['1-1', '2-1']
}
```

| 字段 | 约定 |
| --- | --- |
| `config` | 页面级初始配置，字段与设置表单对应。`title` 用于画布、预览和发布页标题。 |
| `component` | 页面设置表单的文件名（去掉 `.vue`）。复用默认表单时填写 `default-setting`，可省去新建表单的步骤。 |
| `initialWidgetIds` | 按画布顺序填写已注册的组件 `id`。空画布填 `[]`。 |

**独立设置表单 `activity-home-setting.vue`** 和组件设置表单一样，通过 `defineModel('config', …)` 对接 `v-model:config`。这里传入的是整页配置。示例复用标题和名称表单，再添加副标题编辑项。`subtitle` 会随页面配置保存，如需在预览和发布页展示，还要把它接入对应的渲染入口。[画布与预览](../src/layout/index.vue) · [发布页入口](../src/app.vue)

```vue
<script setup>
import DefaultSetting from './default-setting.vue'

const config = defineModel('config', { type: Object, required: true })
</script>

<template>
  <default-setting v-model:config="config" />
  <a-form :model="config" auto-label-width>
    <a-form-item field="subtitle" label="活动副标题">
      <a-input
        :model-value="config.subtitle"
        @update:model-value="config = { ...config, subtitle: $event }"
      />
    </a-form-item>
  </a-form>
</template>
```

已有草稿时，编辑器使用草稿中的页面配置与组件列表。修改初始字段或预置顺序后，可用尚无草稿的浏览器验证首次打开的效果。[草稿初始化](../src/layout/index.vue#L21-L32)

### 开发后自查

- 在该类型尚无草稿的浏览器中打开 `?type=activity-home`，检查页面标题、表单字段、预置组件及其顺序。
- 更改页面字段和组件顺序，确认预览显示修改结果。保存后刷新同一地址，确认草稿恢复，再切换到 `?type=demo` 确认两个类型的草稿相互独立。
- 发布后，在同一浏览器打开 `?type=activity-home&view=published`，核对标题与组件顺序是否符合发布时的内容。

## 快照格式与行为

```json
{
  "config": {
    "title": "活动首页",
    "name": "activity-home",
    "age": null,
    "gender": ""
  },
  "widgets": [
    { "id": 1, "panelItemId": "1-1", "componentConfig": {} },
    { "id": 2, "panelItemId": "2-1", "componentConfig": {} }
  ]
}
```

`config` 是页面设置对象，字段定义随页面类型而定。示例包含默认类型已有的字段。`widgets` 的数组顺序就是渲染顺序。组件名称、图标与渲染入口由 `panelItemId` 对应的注册项提供。已经保存过的注册项 ID 需要保持稳定，变更时应同步迁移快照。

草稿和发布快照分别保存在 `localStorage`。默认页面的草稿键为 `["decorate-pages","/","default","draft"]`，四项依次是存储前缀、部署路径、页面类型和用途。保存草稿更新编辑器下次载入的数据，发布直接读取当前编辑状态并覆盖同类型的发布快照。预览直接使用内存中的当前状态。编辑器读到无法解析的草稿时会提示读取失败并打开初始页面。

## 后端对接位置

当前版本以浏览器存储为读写实现。跨设备编辑、公开访问或远程发布需要确定页面标识、身份权限和接口契约。接入方可通过以下入口替换数据源。

| 场景 | 当前调用入口 | 接入时应确认 |
| --- | --- | --- |
| 编辑器首次加载 | `readPageSnapshot(pageType, PageSnapshot.DRAFT)` | 页面标识、草稿读取和首次进入时的初始状态。 |
| 保存草稿 | `writePageSnapshot(pageType, PageSnapshot.DRAFT, config, widgets)` | 保存接口、失败响应和多人编辑时的版本规则。 |
| 发布页面 | `writePageSnapshot(pageType, PageSnapshot.PUBLISHED, config, widgets)` | 发布接口、发布标识和接口返回的访问地址。 |
| 打开发布页 | `readPageSnapshot(pageType, PageSnapshot.PUBLISHED)` | 按发布标识读取的数据结构、访问权限及页面不存在时的处理。 |

`page-snapshot.js` 当前是同步读写。换成远程接口时，编辑器初始化和发布页应等待加载完成，保存与发布按钮应以接口成功响应作为完成条件。商品与搜索的数据接口在各自的组件内对接，根据业务需要通过配置保存稳定的商品或分类标识。
