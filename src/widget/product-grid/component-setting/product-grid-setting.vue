<script setup>
import { computed, ref } from 'vue'
import { InputNumber as PriceInput, Option as SelectOption, Select as ArcoSelect, Switch as ArcoSwitch } from '@arco-design/web-vue'
import '@arco-design/web-vue/es/input-number/style/index.js'
import '@arco-design/web-vue/es/select/style/index.js'
import '@arco-design/web-vue/es/switch/style/index.js'
import WidgetLayoutPicker from '../../../components/widget-layout-picker.vue'
import ResourceField from '../../../resource-library/resource-field.vue'
import ResourceImage from '../../../resource-library/resource-image.vue'
import { DEFAULT_PRODUCT_GRID_DISPLAY, ProductGridColumns, ProductGridLayout, StorefrontCategory } from '../config.js'

const config = defineModel('config', { type: Object, required: true })
const expandedProductIds = ref([])
const display = computed(() => ({ ...DEFAULT_PRODUCT_GRID_DISPLAY, ...config.value.display }))

function updateDisplay(changes) {
  config.value = { ...config.value, display: { ...display.value, ...changes } }
}

function updateProduct(id, changes) {
  config.value = {
    ...config.value,
    products: config.value.products.map(product => product.id === id ? { ...product, ...changes } : product)
  }
}

function addProduct() {
  const id = config.value.products.reduce((largestId, product) => Math.max(largestId, product.id), 0) + 1
  config.value = {
    ...config.value,
    products: [...config.value.products, { id, name: '', image: '', price: null, category: null }]
  }
  expandedProductIds.value = [id]
}

function moveProduct(index, offset) {
  const products = [...config.value.products]
  const [product] = products.splice(index, 1)
  products.splice(index + offset, 0, product)
  config.value = { ...config.value, products }
}

function removeProduct(id) {
  config.value = { ...config.value, products: config.value.products.filter(product => product.id !== id) }
  expandedProductIds.value = expandedProductIds.value.filter(openId => openId !== id)
}
</script>

<template>
  <a-form :model="config" layout="horizontal" auto-label-width>
    <a-form-item field="title" label="区域标题">
      <a-input :model-value="config.title" @update:model-value="config = { ...config, title: $event }" />
    </a-form-item>
    <a-form-item field="display.layout" label="组件布局">
      <WidgetLayoutPicker
        :options="ProductGridLayout.items"
        :model-value="display.layout"
        @update:model-value="updateDisplay({ layout: $event })"
      />
    </a-form-item>
    <a-form-item v-if="display.layout === ProductGridLayout.GRID" field="display.columns" label="每行商品数">
      <ArcoSelect
        :model-value="display.columns"
        :options="ProductGridColumns.items"
        @update:model-value="updateDisplay({ columns: $event })"
      />
    </a-form-item>

    <div class="display-switches">
      <div class="display-switch">
        <span>显示价格</span>
        <ArcoSwitch
          :model-value="display.showPrice"
          aria-label="显示价格"
          @update:model-value="updateDisplay({ showPrice: $event })"
        />
      </div>
      <div class="display-switch">
        <span>显示分类筛选</span>
        <ArcoSwitch
          :model-value="display.showCategoryFilters"
          aria-label="显示分类筛选"
          @update:model-value="updateDisplay({ showCategoryFilters: $event })"
        />
      </div>
    </div>

    <div class="product-list-heading">
      <h3>商品列表</h3>
      <a-button type="outline" html-type="button" size="small" @click="addProduct">添加商品</a-button>
    </div>

    <a-collapse v-if="config.products.length" v-model:active-key="expandedProductIds" accordion>
      <a-collapse-item v-for="(product, index) in config.products" :key="product.id">
        <template #header>
          <div class="product-summary">
            <resource-image v-if="product.image" :src="product.image" alt="" width="30" height="30" />
            <span>{{ product.name || '商品 ' + (index + 1) }}</span>
          </div>
        </template>

        <a-form-item :field="'products.' + index + '.name'" label="商品名称">
          <a-input :model-value="product.name" @update:model-value="updateProduct(product.id, { name: $event })" />
        </a-form-item>
        <a-form-item :field="'products.' + index + '.image'" label="商品图">
          <resource-field
            type-prefix="image/"
            :model-value="product.image"
            @update:model-value="updateProduct(product.id, { image: $event })"
          />
        </a-form-item>
        <a-form-item :field="'products.' + index + '.price'" label="价格（元）">
          <PriceInput
            :model-value="product.price ?? undefined"
            hide-button
            @update:model-value="updateProduct(product.id, { price: $event ?? null })"
          />
        </a-form-item>
        <a-form-item :field="'products.' + index + '.category'" label="商品分类">
          <ArcoSelect
            :model-value="product.category ?? undefined"
            allow-clear
            @update:model-value="updateProduct(product.id, { category: $event ?? null })"
          >
            <template v-for="item in StorefrontCategory.items" :key="item.value">
              <SelectOption v-if="item.value !== StorefrontCategory.ALL" :value="item.value">{{ item.label }}</SelectOption>
            </template>
          </ArcoSelect>
        </a-form-item>
        <a-space wrap>
          <a-button html-type="button" size="small" :disabled="index === 0" @click="moveProduct(index, -1)">
            上移
          </a-button>
          <a-button
            html-type="button"
            size="small"
            :disabled="index === config.products.length - 1"
            @click="moveProduct(index, 1)"
          >下移</a-button>
          <a-popconfirm content="确认删除该商品吗？" @ok="removeProduct(product.id)">
            <a-button html-type="button" size="small" status="danger">删除</a-button>
          </a-popconfirm>
        </a-space>
      </a-collapse-item>
    </a-collapse>
  </a-form>
</template>

<style scoped>
.display-switches {
  display: grid;
  gap: 2px;
  padding-block: 3px 14px;
  border-bottom: 1px solid var(--color-border-2);
}

.display-switch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 35px;
  color: var(--color-text-1);
}

.product-list-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16px 0 10px;
}

.product-list-heading h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.product-summary {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 30px;
}

.product-summary img {
  flex: 0 0 30px;
  object-fit: cover;
  border-radius: 4px;
}

.product-summary span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
