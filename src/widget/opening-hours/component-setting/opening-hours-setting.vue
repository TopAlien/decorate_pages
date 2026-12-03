<script setup>
import { computed } from 'vue'
import { TimePicker as ArcoTimePicker } from '@arco-design/web-vue'
import '@arco-design/web-vue/es/time-picker/style/index.js'

const config = defineModel('config', { type: Object, required: true })
const schedules = computed(() => [
  { field: 'weekdayHours', label: '周一至周五', text: config.value.weekdayHours },
  { field: 'weekendHours', label: '周六、周日', text: config.value.weekendHours }
].map(schedule => {
  // 旧草稿使用展示文案保存营业时间。只为可识别的当日时段回填选择器，原文保留到下次选择。
  const match = /^(?:((?:[01]\d|2[0-3]):[0-5]\d)\s*[–—~～至-]\s*((?:[01]\d|2[0-3]):[0-5]\d))$/.exec(schedule.text)
  const range = match && match[1] <= match[2] ? match.slice(1) : undefined
  return { ...schedule, range }
}))
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="营业时间标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-form-item v-for="schedule in schedules" :key="schedule.field" :field="schedule.field" :label="schedule.label">
      <div class="schedule-controls">
        <arco-time-picker
          class="schedule-picker"
          type="time-range"
          format="HH:mm"
          :model-value="schedule.range"
          :placeholder="['选择开门时间', '选择打烊时间']"
          :allow-clear="false"
          @update:model-value="$event?.[0] && $event?.[1] && (config = { ...config, [schedule.field]: $event.join('–') })"
        />
        <a-button
          size="small"
          :type="schedule.text === '休息' ? 'primary' : 'secondary'"
          :aria-pressed="schedule.text === '休息'"
          @click="config = { ...config, [schedule.field]: '休息' }"
        >
          休息
        </a-button>
      </div>
      <template v-if="schedule.text && !schedule.range && schedule.text !== '休息'" #extra>
        已保存的时段 {{ schedule.text }}
      </template>
    </a-form-item>
    <a-form-item field="note" label="营业备注">
      <a-input :model-value="config.note" @update:model-value="config = { ...config, note: $event }" />
    </a-form-item>
  </a-form>
</template>

<style scoped>
.schedule-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.schedule-picker {
  flex: 1;
  min-width: 0;
}
</style>
