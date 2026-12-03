<script setup>
import ResourceImage from '../../resource-library/resource-image.vue'
import { StoreIntroLayout } from './config.js'

const props = defineProps({
  widget: { type: Object, required: true }
})
</script>

<template>
  <section
    class="store-intro"
    :class="{
      'store-intro--side': props.widget.componentConfig.image &&
        (props.widget.componentConfig.layout ?? StoreIntroLayout.STACKED) === StoreIntroLayout.SIDE
    }"
  >
    <resource-image
      v-if="props.widget.componentConfig.image"
      :src="props.widget.componentConfig.image"
      alt=""
      loading="lazy"
    />
    <div class="intro-copy">
      <h2>{{ props.widget.componentConfig.title }}</h2>
      <p>{{ props.widget.componentConfig.description }}</p>
    </div>
  </section>
</template>

<style scoped>
.store-intro {
  margin: 0 16px 20px;
  overflow: hidden;
  border: 1px solid #e9e5dc;
  border-radius: 12px;
  background: #f8f6f0;
  color: #27362b;
}

.store-intro img {
  display: block;
  width: 100%;
  aspect-ratio: 2.3;
  background: #ddd8ca;
  object-fit: cover;
}

.intro-copy {
  padding: 15px 16px 17px;
  overflow-wrap: anywhere;
}

.intro-copy h2 {
  margin: 0 0 7px;
  font: 700 20px / 1.3 'Songti SC', 'Noto Serif CJK SC', SimSun, serif;
}

.intro-copy p {
  margin: 0;
  color: #4d5346;
  font-size: 14px;
  line-height: 1.7;
  white-space: pre-line;
}

.store-intro--side {
  display: grid;
  grid-template-columns: minmax(0, 36%) minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 10px;
}

.store-intro--side img {
  aspect-ratio: 1;
  border-radius: 8px;
}

.store-intro--side .intro-copy {
  padding: 4px 4px 4px 0;
}

.store-intro--side h2 {
  font-size: 18px;
}

.store-intro--side p {
  font-size: 13px;
  line-height: 1.6;
}
</style>
