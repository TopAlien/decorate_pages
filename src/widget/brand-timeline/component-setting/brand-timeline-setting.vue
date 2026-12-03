<script setup>
import { computed } from 'vue'
import { YearPicker as ArcoYearPicker } from '@arco-design/web-vue'
import '@arco-design/web-vue/es/date-picker/style/index.js'

const config = defineModel('config', { type: Object, required: true })
const milestones = computed(() => config.value.milestones.map(milestone => ({
  ...milestone,
  // 旧草稿可能是自由填写的时间文案，只有明确的年份才回填年份面板。
  year: /^(\d{4})(?:\s*年)?$/.exec(milestone.period)?.[1]
})))

function updateMilestone(id, changes) {
  config.value = {
    ...config.value,
    milestones: config.value.milestones.map(milestone => milestone.id === id ? { ...milestone, ...changes } : milestone)
  }
}
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="时间轴标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-collapse v-if="config.milestones.length">
      <a-collapse-item
        v-for="(milestone, index) in milestones"
        :key="milestone.id"
        :header="milestone.title || `故事节点 ${index + 1}`"
      >
        <template #extra>
          <a-button
            type="text"
            size="mini"
            status="danger"
            :aria-label="`移除${milestone.title || `故事节点 ${index + 1}`}`"
            @click.stop="config = { ...config, milestones: config.milestones.filter(item => item.id !== milestone.id) }"
          >
            移除
          </a-button>
        </template>
        <a-form-item :field="`milestones.${index}.period`" label="节点年份">
          <arco-year-picker
            class="milestone-year-picker"
            :model-value="milestone.year"
            format="YYYY"
            value-format="YYYY"
            placeholder="选择年份"
            disabled-input
            @update:model-value="updateMilestone(milestone.id, { period: $event ? `${$event} 年` : '' })"
          />
          <template v-if="milestone.period && !milestone.year" #extra>
            已保存的时间 {{ milestone.period }}
          </template>
        </a-form-item>
        <a-form-item :field="`milestones.${index}.title`" label="节点标题">
          <a-input :model-value="milestone.title" @update:model-value="updateMilestone(milestone.id, { title: $event })" />
        </a-form-item>
        <a-form-item :field="`milestones.${index}.description`" label="节点介绍">
          <a-input
            :model-value="milestone.description"
            @update:model-value="updateMilestone(milestone.id, { description: $event })"
          />
        </a-form-item>
      </a-collapse-item>
    </a-collapse>
    <a-button
      class="add-milestone"
      long
      @click="config = {
        ...config,
        milestones: [...config.milestones, {
          id: config.milestones.reduce((largest, item) => Math.max(largest, item.id), 0) + 1,
          period: '',
          title: '新的故事节点',
          description: ''
        }]
      }"
    >
      添加故事节点
    </a-button>
  </a-form>
</template>

<style scoped>
.milestone-year-picker {
  width: 100%;
}

.add-milestone {
  margin-top: 12px;
}
</style>
