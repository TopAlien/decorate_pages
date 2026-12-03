<script setup>
import { computed } from 'vue'
import { IconClockCircle } from '@arco-design/web-vue/es/icon'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
</script>

<template>
  <section class="opening-hours">
    <h2><icon-clock-circle aria-hidden="true" /> {{ config.title }}</h2>
    <dl>
      <div>
        <dt>周一至周五</dt>
        <dd>{{ config.weekdayHours }}</dd>
      </div>
      <div>
        <dt>周六、周日</dt>
        <dd>{{ config.weekendHours }}</dd>
      </div>
    </dl>
    <p v-if="config.note">{{ config.note }}</p>
  </section>
</template>

<style scoped>
.opening-hours {
  margin: 0 16px 16px;
  padding: 16px;
  border: 1px solid #e8ddc4;
  border-radius: 14px;
  background: #fbf7ec;
  color: #49391f;
  overflow-wrap: anywhere;
}

.opening-hours h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 10px;
  font-size: 17px;
}

.opening-hours h2 :deep(svg) {
  flex: none;
}

.opening-hours dl {
  margin: 0;
  font-size: 14px;
}

.opening-hours dl div {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  padding-block: 8px;
  border-bottom: 1px solid #e8ddc4;
}

.opening-hours dd {
  margin: 0;
  text-align: end;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.opening-hours p {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.5;
}
</style>
