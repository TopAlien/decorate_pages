<script setup>
import { computed } from 'vue'
import { IconCheckCircle } from '@arco-design/web-vue/es/icon'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
</script>

<template>
  <section class="service-promises">
    <h2>{{ config.title }}</h2>
    <ul class="promise-list">
      <li v-for="promise in config.promises" :key="promise.id">
        <icon-check-circle aria-hidden="true" class="promise-icon" />
        <div>
          <h3>{{ promise.title }}</h3>
          <p v-if="promise.description">{{ promise.description }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.service-promises {
  margin: 0 16px 16px;
  padding: 16px;
  border: 1px solid #dfe5ed;
  border-radius: 14px;
  background: #f5f8fc;
  color: #243b57;
  overflow-wrap: anywhere;
}

.service-promises h2 {
  margin: 0 0 10px;
  font-size: 17px;
}

.promise-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 115px), 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.promise-list li {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding: 9px;
  border-radius: 8px;
  background: white;
}

.promise-icon {
  flex: none;
  margin-top: 2px;
  color: #365f88;
}

.promise-list h3,
.promise-list p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
}

.promise-list p {
  margin-top: 3px;
  color: #46576c;
}
</style>
