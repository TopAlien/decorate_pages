<script setup>
const config = defineModel('config', { type: Object, required: true })

function updatePromise(id, changes) {
  config.value = {
    ...config.value,
    promises: config.value.promises.map(promise => promise.id === id ? { ...promise, ...changes } : promise)
  }
}
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="服务标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-collapse v-if="config.promises.length">
      <a-collapse-item
        v-for="(promise, index) in config.promises"
        :key="promise.id"
        :header="promise.title || `服务承诺 ${index + 1}`"
      >
        <template #extra>
          <a-button
            type="text"
            size="mini"
            status="danger"
            :aria-label="`移除${promise.title || `服务承诺 ${index + 1}`}`"
            @click.stop="config = { ...config, promises: config.promises.filter(item => item.id !== promise.id) }"
          >
            移除
          </a-button>
        </template>
        <a-form-item :field="`promises.${index}.title`" label="承诺名称">
          <a-input :model-value="promise.title" @update:model-value="updatePromise(promise.id, { title: $event })" />
        </a-form-item>
        <a-form-item :field="`promises.${index}.description`" label="承诺说明">
          <a-input
            :model-value="promise.description"
            @update:model-value="updatePromise(promise.id, { description: $event })"
          />
        </a-form-item>
      </a-collapse-item>
    </a-collapse>
    <a-button
      class="add-promise"
      long
      @click="config = {
        ...config,
        promises: [...config.promises, {
          id: config.promises.reduce((largest, item) => Math.max(largest, item.id), 0) + 1,
          title: '新的服务承诺',
          description: ''
        }]
      }"
    >
      添加服务承诺
    </a-button>
  </a-form>
</template>

<style scoped>
.add-promise {
  margin-top: 12px;
}
</style>
