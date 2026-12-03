import { createApp } from 'vue'
import { Button, Collapse, Divider, Empty, Form, Input, Modal, Popconfirm, Result, Space } from '@arco-design/web-vue'
import {
  IconComputer, IconDelete, IconDragArrow, IconLayers, IconMobile, IconSave, IconSettings
} from '@arco-design/web-vue/es/icon'

import '@arco-design/web-vue/es/button/style/index.js'
import '@arco-design/web-vue/es/collapse/style/index.js'
import '@arco-design/web-vue/es/divider/style/index.js'
import '@arco-design/web-vue/es/empty/style/index.js'
import '@arco-design/web-vue/es/form/style/index.js'
import '@arco-design/web-vue/es/input/style/index.js'
import '@arco-design/web-vue/es/message/style/index.js'
import '@arco-design/web-vue/es/modal/style/index.js'
import '@arco-design/web-vue/es/popconfirm/style/index.js'
import '@arco-design/web-vue/es/result/style/index.js'
import '@arco-design/web-vue/es/space/style/index.js'
import App from './app.vue'

const app = createApp(App)
for (const component of [
  Button, Collapse, Divider, Empty, Form, Input, Modal, Popconfirm, Result, Space,
  IconComputer, IconDelete, IconDragArrow, IconLayers, IconMobile, IconSave, IconSettings
]) {
  app.use(component)
}
app.mount('#app')
