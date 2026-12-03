const files = import.meta.glob('../widget/*/index.vue', {
  eager: true,
  import: 'default'
})

export default Object.fromEntries(
  Object.entries(files).map(([path, component]) => [path.split('/').at(-2), component])
)
