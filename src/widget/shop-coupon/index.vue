<script setup>
import { computed } from 'vue'
import { useWidgetActivity } from '../../layout/widget-activity.js'

const props = defineProps({ widget: { type: Object, required: true } })
const config = computed(() => props.widget.componentConfig)
const { records, error, record, editable } = useWidgetActivity(props.widget)
const claimed = computed(() => records.value.includes(config.value.code))
const unavailable = computed(() => claimed.value || config.value.code === '')
</script>

<template>
  <section class="shop-coupon">
    <div class="coupon-offer">
      <div>
        <h2>{{ config.title }}</h2>
        <p>{{ config.terms }}</p>
      </div>
      <strong>{{ config.offer }}</strong>
    </div>
    <div class="coupon-action">
      <p role="status" class="coupon-status">
        <template v-if="error">{{ error }}</template>
        <template v-else-if="claimed">券码 <strong>{{ config.code }}</strong></template>
        <template v-else-if="config.code === ''">暂未设置券码</template>
      </p>
      <button
        type="button"
        :disabled="editable || unavailable"
        :class="{ 'coupon-unavailable': unavailable }"
        @click="record(config.code)"
      >
        {{ claimed ? '已领取' : '领取优惠券' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.shop-coupon {
  margin: 0 16px 16px;
  border: 1px solid #efcdbd;
  border-radius: 14px;
  background: #fff5ed;
  color: #592d21;
  overflow-wrap: anywhere;
}

.coupon-offer,
.coupon-action {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px;
}

.coupon-offer h2 {
  margin: 0;
  font-size: 16px;
}

.coupon-offer p,
.coupon-status {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.45;
}

.coupon-offer strong {
  color: #9b3521;
  font-size: 28px;
  line-height: 1.15;
}

.coupon-action {
  padding-block: 10px;
  border-top: 1px dashed #dca58d;
}

.coupon-status {
  flex: 1 1 120px;
  margin: 0;
}

.coupon-action button {
  min-height: 44px;
  margin-inline-start: auto;
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: #8e331f;
  color: white;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.coupon-action button:active:not(:disabled) {
  background: #6f2415;
}

.coupon-action button:disabled {
  cursor: default;
}

.coupon-action .coupon-unavailable {
  background: #efdfd5;
  color: #674940;
}
</style>
