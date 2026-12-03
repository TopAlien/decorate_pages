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

## 注册装修组件

以下步骤以活动横幅为例。

1. 新建 `src/widget/promo-banner/index.vue`。组件接收必传的 `widget` 对象，渲染所需字段从 `widget.componentConfig` 读取。编辑画布、预览和发布页使用同一渲染组件。
2. 需要配置表单时，新建 `src/widget/promo-banner/component-setting/promo-banner-setting.vue`，用 `defineModel('config', { type: Object, required: true })` 接收配置。表单修改后提交新的配置对象。
3. 在现有分组的 `children` 中注册组件。文件名和目录名采用短横线命名，注册值与目录名或去掉扩展名的文件名一致。[组件注册表](../src/config/panel-setting.js)

```js
{
  id: '1-3',
  label: '活动横幅',
  icon: promoBannerIcon,
  name: 'promo-banner',
  useComponentName: 'promo-banner-setting',
  componentConfig: { title: '' },
  maxCount: 1
}
```

| 字段 | 约定 |
| --- | --- |
| `id` | 注册项的稳定标识，现有条目使用「分组 ID-条目 ID」，必须全局唯一。快照通过它恢复组件。 |
| `label` / `icon` | 组件面板和管理列表使用的名称与图标。图标可使用模块导入的图片地址或通过 `markRaw` 注册的 Vue 图标组件。 |
| `name` | `src/widget/` 下的目录名，该目录包含 `index.vue`。 |
| `useComponentName` | 设置表单的文件名，不含 `.vue`。设置表单名在项目内保持唯一。为空时使用默认组件设置。 |
| `componentConfig` | 实例的初始配置。编辑器在添加实例时复制它，配置值须可结构化克隆并可用 JSON 序列化。 |
| `maxCount` | 当前注册项在同一页面内的最大实例数，省略或填 `0` 表示不限。 |
| `currentCount` | 可选的初始占用数。界面显示值由初始占用数加当前画布实例数得出。 |

运行时的 `widget.id` 是画布实例的数字 ID，`widget.panelItemId` 是上表的注册项 ID。同一注册项可产生多个各自可编辑、排序和删除的实例。

组件与表单通过 [自动导入目录](../src/auto-import/) 注册。新增表单需要使用额外的 Arco 组件时，在 `src/main.js` 中补充对应注册和样式。

## 新增页面类型

1. 添加 URL `type` 的枚举值。[页面类型枚举](../src/config/editor-enums.js)
2. 注册枚举值，填写初始 `config`、对应的 `component` 文件名和按顺序排列的 `initialWidgetIds`。空画布使用空数组。[设置表单映射](../src/config/page-setting-select.js)
3. 将表单放入 `src/layout/setting/page-setting/`，通过 `v-model:config` 接收和更新页面配置。画布使用 `config.title` 显示页面标题。
4. 使用 `?type=对应值` 打开编辑器。省略 `type` 或使用未注册的值时加载默认页面。用 `?type=对应值&view=published` 查看同一类型的发布快照。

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
