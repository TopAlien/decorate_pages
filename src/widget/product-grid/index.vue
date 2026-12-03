<script setup>
import { computed, ref } from 'vue'
import ResourceImage from '../../resource-library/resource-image.vue'
import { DEFAULT_PRODUCT_GRID_DISPLAY, ProductGridLayout, StorefrontCategory } from './config.js'

const props = defineProps({
  widget: { type: Object, required: true }
})

/** 商品以人民币元标价，保留价格中的小数。 */
const CNY_PRICE_FORMAT = new Intl.NumberFormat('zh-CN', {
  style: 'currency',
  currency: 'CNY',
  minimumFractionDigits: 0
})
const category = ref(StorefrontCategory.ALL)
const display = computed(() => ({ ...DEFAULT_PRODUCT_GRID_DISPLAY, ...props.widget.componentConfig.display }))
const products = computed(() => {
  const items = props.widget.componentConfig.products
  return !display.value.showCategoryFilters || category.value === StorefrontCategory.ALL
    ? items
    : items.filter(product => product.category === category.value)
})
</script>

<template>
  <section class="product-section">
    <div class="product-header">
      <h2>{{ props.widget.componentConfig.title }}</h2>
      <div v-if="display.showCategoryFilters" class="category-filters" role="group" aria-label="商品分类" @click.stop>
        <button
          v-for="item in StorefrontCategory.items"
          :key="item.value"
          type="button"
          :aria-pressed="category === item.value"
          @click="category = item.value"
        >{{ item.label }}</button>
      </div>
    </div>

    <ul
      class="product-grid"
      :class="{ 'product-grid--list': display.layout === ProductGridLayout.LIST }"
      :style="{ '--product-columns': display.columns }"
    >
      <li v-for="product in products" :key="product.id" class="product-card">
        <div class="product-image">
          <resource-image
            v-if="product.image"
            :src="product.image"
            :alt="product.name"
            width="480"
            height="480"
            loading="lazy"
          />
        </div>
        <div class="product-details">
          <h3>{{ product.name }}</h3>
          <p v-if="display.showPrice && product.price != null">{{ CNY_PRICE_FORMAT.format(product.price) }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.product-section {
  padding: 21px 16px 18px;
  color: #27362b;
}

.product-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  column-gap: 12px;
  margin-bottom: 10px;
}

.product-header h2 {
  margin: 0;
  font: 700 22px / 1.3 'Songti SC', 'Noto Serif CJK SC', SimSun, serif;
  overflow-wrap: anywhere;
}

.category-filters {
  display: flex;
  gap: 3px;
}

.category-filters button {
  border: 0;
  padding: 6px 8px;
  min-width: 44px;
  min-height: 44px;
  border-radius: 4px;
  background: transparent;
  color: #555d51;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.category-filters button[aria-pressed="true"] {
  color: #254434;
  font-weight: 700;
  text-decoration: underline 2px;
  text-underline-offset: 7px;
}

.category-filters button:focus-visible {
  outline: 2px solid #254434;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(var(--product-columns), minmax(0, 1fr));
  gap: 12px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.product-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #eae8e0;
  border-radius: 10px;
  background: #fdfcf9;
}

.product-image {
  aspect-ratio: 1;
  background: #f0eee7;
  overflow: hidden;
}

.product-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-details {
  min-width: 0;
  padding: 9px 10px 10px;
}

.product-card h3 {
  margin: 0 0 3px;
  font-size: 14px;
  line-height: 1.4;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.product-card p {
  margin: 0;
  color: #764325;
  font-size: 15px;
  font-weight: 650;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.product-grid--list {
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}

.product-grid--list .product-card {
  display: grid;
  grid-template-columns: minmax(0, 28%) minmax(0, 1fr);
  column-gap: 9px;
  align-items: center;
  padding: 7px;
}

.product-grid--list .product-image {
  border-radius: 7px;
}

.product-grid--list .product-details {
  padding: 3px 8px 3px 0;
}
</style>
