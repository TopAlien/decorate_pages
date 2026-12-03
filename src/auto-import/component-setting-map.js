import defaultSetting from '../layout/setting/component-setting/default-setting.vue'

const files = import.meta.glob('../widget/*/component-setting/*.vue', {
  eager: true,
  import: 'default'
})

export default Object.fromEntries([
  ['default-setting', defaultSetting],
  ...Object.entries(files).map(([path, component]) => [path.split('/').at(-1).slice(0, -4), component])
])
