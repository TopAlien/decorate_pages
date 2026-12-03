<script setup>
import { computed, ref, watch } from 'vue'
import ResourceImage from '../../resource-library/resource-image.vue'
import { CarouselLayout } from './config.js'

const props = defineProps({
  widget: { type: Object, required: true }
})

const viewport = ref(null)
const activeIndex = ref(0)
// 未选择图片的编辑项保留在设置中，选择后加入轮播。
const slides = computed(() => props.widget.componentConfig.slides.filter(slide => slide.image))

function scrollToSlide(index) {
  const slideCount = slides.value.length
  const element = viewport.value
  if (!element || !slideCount) return
  const targetIndex = (index + slideCount) % slideCount
  element.scrollTo({ left: targetIndex * element.clientWidth })
}

function updateActiveSlide(event) {
  const { scrollLeft, clientWidth } = event.currentTarget
  if (clientWidth) activeIndex.value = Math.round(scrollLeft / clientWidth)
}

watch(() => slides.value.length, count => {
  activeIndex.value = Math.min(activeIndex.value, Math.max(count - 1, 0))
}, { flush: 'post' })
</script>

<template>
  <section
    v-if="slides.length"
    class="image-carousel"
    :class="{
      'image-carousel--stacked': (props.widget.componentConfig.layout ?? CarouselLayout.OVERLAY) === CarouselLayout.STACKED,
      'image-carousel--multiple': slides.length > 1
    }"
    aria-label="轮播图"
  >
    <div
      ref="viewport"
      class="carousel-viewport"
      tabindex="0"
      @scroll="updateActiveSlide"
      @keydown.left.prevent="scrollToSlide(activeIndex - 1)"
      @keydown.right.prevent="scrollToSlide(activeIndex + 1)"
    >
      <div
        v-for="(slide, index) in slides"
        :key="slide.id"
        class="carousel-slide"
        :aria-hidden="index !== activeIndex"
      >
        <resource-image :src="slide.image" alt="" :loading="index === 0 ? 'eager' : 'lazy'" draggable="false" />
        <div v-if="slide.title || slide.description" class="carousel-caption">
          <h2 v-if="slide.title">{{ slide.title }}</h2>
          <p v-if="slide.description">{{ slide.description }}</p>
        </div>
      </div>
    </div>

    <div v-if="slides.length > 1" class="carousel-controls" @click.stop>
      <button type="button" class="carousel-arrow previous" aria-label="上一张" @click="scrollToSlide(activeIndex - 1)">
        <span aria-hidden="true"></span>
      </button>
      <div class="carousel-pagination">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          :aria-label="'第 ' + (index + 1) + ' 张'"
          :aria-current="activeIndex === index ? 'true' : undefined"
          @click="scrollToSlide(index)"
        >
          <span aria-hidden="true"></span>
        </button>
      </div>
      <button type="button" class="carousel-arrow next" aria-label="下一张" @click="scrollToSlide(activeIndex + 1)">
        <span aria-hidden="true"></span>
      </button>
    </div>
  </section>
  <div v-else class="carousel-empty">暂无轮播图片</div>
</template>

<style scoped>
.image-carousel {
  position: relative;
  container-type: inline-size;
  margin: 0 16px;
  border-radius: 12px;
  overflow: hidden;
  background: #21332a;
  color: #fffaf0;
}

.carousel-viewport {
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
}

.carousel-viewport::-webkit-scrollbar {
  display: none;
}

.carousel-viewport:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -4px;
}

.carousel-slide {
  display: grid;
  position: relative;
  flex: 0 0 100%;
  min-width: 0;
  aspect-ratio: 1.48;
  scroll-snap-align: start;
  align-items: center;
  isolation: isolate;
}

.carousel-slide img,
.carousel-slide::after {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}

.carousel-slide img {
  object-fit: cover;
}

.carousel-slide::after {
  content: '';
  background: linear-gradient(90deg, rgb(16 29 22 / 82%), rgb(16 29 22 / 29%) 64%, transparent);
}

.carousel-caption {
  margin: 0 22px 28px;
  max-width: 56%;
  overflow-wrap: anywhere;
}

.carousel-caption h2 {
  margin: 0;
  font: 600 clamp(24px, 8cqi, 32px) / 1.16 'Songti SC', 'Noto Serif CJK SC', SimSun, serif;
  letter-spacing: 0.04em;
}

.carousel-caption p {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.5;
}

.carousel-controls {
  position: absolute;
  inset: auto 10px 3px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: none;
}

.carousel-controls button {
  display: grid;
  place-items: center;
  min-width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
  pointer-events: auto;
}

.carousel-controls button:focus-visible {
  outline: 2px solid #fffaf0;
  outline-offset: -2px;
}

.carousel-arrow span {
  display: grid;
  place-items: center;
  width: 29px;
  height: 29px;
  border-radius: 50%;
  background-color: rgb(12 21 16 / 55%);
}

.carousel-arrow span::after {
  content: '';
  width: 7px;
  height: 7px;
  border-right: 1.5px solid;
  border-top: 1.5px solid;
  transform: translateX(-1px) rotate(45deg);
}

.carousel-arrow.previous span::after {
  transform: translateX(1px) rotate(-135deg);
}

.carousel-pagination {
  display: flex;
  max-width: calc(100% - 88px);
  overflow-x: auto;
  scrollbar-width: thin;
}

.carousel-pagination button {
  min-width: 32px;
  position: relative;
}

.carousel-pagination span {
  width: 8px;
  height: 8px;
  border: 1px solid rgb(255 250 240 / 85%);
  border-radius: 10px;
  background: rgb(12 21 16 / 70%);
}

.carousel-pagination [aria-current="true"] span {
  width: 18px;
  background: #fffaf0;
}

.image-carousel--stacked {
  border: 1px solid #e9e5dc;
  background: #f8f6f0;
  color: #243427;
}

.image-carousel--stacked .carousel-slide {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  aspect-ratio: auto;
}

.image-carousel--stacked .carousel-slide img {
  position: static;
  z-index: auto;
  height: auto;
  aspect-ratio: 1.9;
}

.image-carousel--stacked .carousel-slide::after {
  display: none;
}

.image-carousel--stacked .carousel-caption {
  max-width: none;
  margin: 0;
  padding: 14px 16px 16px;
}

.image-carousel--stacked .carousel-caption h2 {
  font-size: 23px;
}

.image-carousel--stacked .carousel-caption p {
  margin-top: 6px;
  color: #555d51;
}

.image-carousel--stacked.image-carousel--multiple .carousel-slide {
  padding-bottom: 40px;
}

.image-carousel--stacked .carousel-arrow span {
  background: #e6ece3;
}

.image-carousel--stacked .carousel-pagination span {
  border-color: #6c796e;
  background: transparent;
}

.image-carousel--stacked .carousel-pagination [aria-current="true"] span {
  background: #334f3b;
}

.image-carousel--stacked .carousel-controls button:focus-visible {
  outline-color: #334f3b;
}

.carousel-empty {
  margin: 0 12px;
  display: grid;
  place-items: center;
  min-height: 100px;
  border-radius: 14px;
  background: #f0eee7;
  color: #555a4d;
}

@media (prefers-reduced-motion: reduce) {
  .carousel-viewport {
    scroll-behavior: auto;
  }
}
</style>
