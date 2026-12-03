<script setup>
const props = defineProps({
  widget: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="shop_search">
    shop search
    {{ props.widget.label }}
  </div>
</template>
