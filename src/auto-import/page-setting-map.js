const files = import.meta.glob('../layout/setting/page-setting/*.vue', {
  eager: true,
  import: 'default'
})

export default Object.fromEntries(
  Object.entries(files).map(([path, component]) => [path.split('/').at(-1).slice(0, -4), component])
)
