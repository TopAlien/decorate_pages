<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { IconCheck } from '@arco-design/web-vue/es/icon'
import { useWidgetActivity } from '../../layout/widget-activity.js'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
const { records, error, record, editable } = useWidgetActivity(props.widget)
const today = ref(new Date())
const todayKey = computed(() => dateKey(today.value))
const checkedIn = computed(() => records.value.includes(todayKey.value))
const monthLabel = computed(() => today.value.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' }))
const weekdays = ['一', '二', '三', '四', '五', '六', '日']
const weeks = computed(() => {
  const year = today.value.getFullYear()
  const month = today.value.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  // 日历按周一到周日排列，星期日的 getDay() 返回 0。
  const leadingDays = (firstDay + weekdays.length - 1) % weekdays.length
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  return Array.from({ length: Math.ceil((leadingDays + daysInMonth) / weekdays.length) }, (_, week) => (
    weekdays.map((_, column) => {
      const day = week * weekdays.length + column - leadingDays + 1
      if (day < 1 || day > daysInMonth) return null
      return { day, key: dateKey(new Date(year, month, day)) }
    })
  ))
})

function dateKey(date) {
  // 按访客设备的本地日期签到，避免 UTC 零点改变签到归属日期。
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

let clock
onMounted(() => {
  if (!editable) {
    clock = window.setInterval(() => { today.value = new Date() }, 60_000)
  }
})
onUnmounted(() => window.clearInterval(clock))
</script>

<template>
  <section class="check-in-calendar">
    <header>
      <h2>{{ config.title }}</h2>
      <p v-if="config.description">{{ config.description }}</p>
    </header>
    <table class="calendar-grid">
      <caption>{{ monthLabel }}</caption>
      <thead>
        <tr>
          <th v-for="day in weekdays" :key="day" scope="col">{{ day }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(week, weekIndex) in weeks" :key="weekIndex">
          <td v-for="(entry, dayIndex) in week" :key="dayIndex">
            <time
              v-if="entry"
              :datetime="entry.key"
              :aria-current="entry.key === todayKey ? 'date' : undefined"
              :aria-label="records.includes(entry.key) ? `${entry.day}日，已签到` : `${entry.day}日`"
              :class="{ 'checked-in': records.includes(entry.key), today: entry.key === todayKey }"
            >
              {{ entry.day }}
              <icon-check v-if="records.includes(entry.key)" aria-hidden="true" />
            </time>
          </td>
        </tr>
      </tbody>
    </table>
    <button
      type="button"
      :disabled="editable || checkedIn"
      :class="{ 'check-in-complete': checkedIn }"
      @click="today = new Date(); record(todayKey)"
    >
      {{ checkedIn ? '今日已签到' : '今日签到' }}
    </button>
    <p v-if="error" class="check-in-error" role="status">{{ error }}</p>
  </section>
</template>

<style scoped>
.check-in-calendar {
  margin: 0 16px 16px;
  padding: 16px;
  border: 1px solid #dce7df;
  border-radius: 14px;
  background: #f4f8f4;
  color: #254336;
  overflow-wrap: anywhere;
}

.check-in-calendar h2 {
  margin: 0;
  font-size: 17px;
}

.check-in-calendar p {
  margin: 5px 0 0;
  font-size: 13px;
  line-height: 1.5;
}

.calendar-grid {
  width: 100%;
  margin-block: 12px;
  border-spacing: 2px;
  table-layout: fixed;
  text-align: center;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.calendar-grid caption {
  padding-block-end: 6px;
  text-align: left;
  font-weight: 700;
}

.calendar-grid th {
  padding-block: 4px;
  font-weight: 500;
}

.calendar-grid time {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px;
  min-height: 30px;
  border-radius: 7px;
}

.calendar-grid .today {
  box-shadow: inset 0 0 0 1px #477359;
  font-weight: 700;
}

.calendar-grid .checked-in {
  background: #d5e9da;
}

.check-in-calendar button {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  background: #28573e;
  color: white;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.check-in-calendar button:active:not(:disabled) {
  background: #1d3e2e;
}

.check-in-calendar button:disabled {
  cursor: default;
}

.check-in-calendar .check-in-complete {
  background: #deebe1;
  color: #355340;
}

.check-in-calendar .check-in-error {
  color: #8e331f;
}
</style>
