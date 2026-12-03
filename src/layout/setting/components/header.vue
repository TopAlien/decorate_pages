<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div>
    <div class="setting-heading">
      <h2>{{ props.title }}</h2>
      <slot name="actions" />
    </div>
    <a-divider style="border-bottom-style: dashed" />
  </div>
</template>

<style scoped>
.setting-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.setting-heading h2 {
  margin: 0;
}
</style>
