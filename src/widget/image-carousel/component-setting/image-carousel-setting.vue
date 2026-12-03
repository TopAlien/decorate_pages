<script setup>
import WidgetLayoutPicker from '../../../components/widget-layout-picker.vue'
import ResourceField from '../../../resource-library/resource-field.vue'
import { CarouselLayout } from '../config.js'

const config = defineModel('config', { type: Object, required: true })

function updateSlide(id, changes) {
  config.value = {
    ...config.value,
    slides: config.value.slides.map(slide => slide.id === id ? { ...slide, ...changes } : slide)
  }
}

function addSlide() {
  const id = config.value.slides.reduce((largestId, slide) => Math.max(largestId, slide.id), 0) + 1
  config.value = {
    ...config.value,
    slides: [...config.value.slides, { id, image: '', title: '', description: '' }]
  }
}

function moveSlide(index, direction) {
  const slides = [...config.value.slides]
  const [slide] = slides.splice(index, 1)
  slides.splice(index + direction, 0, slide)
  config.value = { ...config.value, slides }
}
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="layout" label="组件布局">
      <WidgetLayoutPicker
        :options="CarouselLayout.items"
        :model-value="config.layout ?? CarouselLayout.OVERLAY"
        @update:model-value="config = { ...config, layout: $event }"
      />
    </a-form-item>
    <fieldset v-for="(slide, index) in config.slides" :key="slide.id" class="slide-fields">
      <legend>图片 {{ index + 1 }}</legend>
      <a-form-item :field="'slides.' + index + '.image'" label="图片">
        <resource-field
          type-prefix="image/"
          :model-value="slide.image"
          @update:model-value="updateSlide(slide.id, { image: $event })"
        />
      </a-form-item>
      <a-form-item :field="'slides.' + index + '.title'" label="标题">
        <a-input :model-value="slide.title" @update:model-value="updateSlide(slide.id, { title: $event })" />
      </a-form-item>
      <a-form-item :field="'slides.' + index + '.description'" label="副标题">
        <a-input :model-value="slide.description" @update:model-value="updateSlide(slide.id, { description: $event })" />
      </a-form-item>
      <a-space wrap>
        <a-button html-type="button" :disabled="index === 0" @click="moveSlide(index, -1)">上移</a-button>
        <a-button html-type="button" :disabled="index === config.slides.length - 1" @click="moveSlide(index, 1)">下移</a-button>
        <a-button
          html-type="button"
          status="danger"
          @click="config = { ...config, slides: config.slides.filter(item => item.id !== slide.id) }"
        >删除</a-button>
      </a-space>
    </fieldset>
    <a-button type="primary" html-type="button" @click="addSlide">添加图片</a-button>
  </a-form>
</template>

<style scoped>
.slide-fields {
  min-width: 0;
  margin: 0 0 16px;
  padding: 12px;
  border: 1px solid var(--color-border-2);
  border-radius: 6px;
}

.slide-fields legend {
  padding: 0 5px;
  color: var(--color-text-1);
  font-size: 14px;
  font-weight: 600;
}
</style>
