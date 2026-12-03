<script setup>
import { computed } from 'vue'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
</script>

<template>
  <section class="brand-timeline">
    <h2>{{ config.title }}</h2>
    <ol class="milestones">
      <li v-for="milestone in config.milestones" :key="milestone.id">
        <p class="milestone-period">{{ milestone.period }}</p>
        <h3>{{ milestone.title }}</h3>
        <p v-if="milestone.description" class="milestone-description">{{ milestone.description }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.brand-timeline {
  margin: 0 16px 16px;
  padding: 18px 16px;
  border: 1px solid #e9e5dc;
  border-radius: 14px;
  background: #f8f6f0;
  color: #27362b;
  overflow-wrap: anywhere;
}

.brand-timeline h2 {
  margin: 0 0 14px;
  font: 700 20px / 1.35 'Songti SC', 'Noto Serif CJK SC', SimSun, serif;
}

.milestones {
  margin: 0 0 0 5px;
  padding: 0;
  list-style: none;
}

.milestones li {
  position: relative;
  padding-inline-start: 17px;
}

.milestones li:not(:last-child) {
  padding-block-end: 14px;
  border-inline-start: 1px solid #a9b7a0;
}

.milestones li::before {
  position: absolute;
  inset: 5px auto auto -4px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #577452;
  content: '';
}

.milestone-period {
  margin: 0;
  color: #496343;
  font-size: 12px;
  font-weight: 650;
}

.milestones h3 {
  margin: 2px 0 0;
  font-size: 15px;
}

.milestone-description {
  margin: 3px 0 0;
  color: #4d5346;
  font-size: 13px;
  line-height: 1.6;
}
</style>
