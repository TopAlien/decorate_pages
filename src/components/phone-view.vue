<template>
  <div class="phone_view">
    <img
      class="phone_view--state"
      src="../assets/phoneTop.png"
      alt=""
    />
    <slot />
  </div>
</template>



<style>
.phone_view {
  position: relative;
  width: min(375px, 100%);
  background-color: white;
  /* 预览弹窗有自己的字体和行高，手机内容在各入口统一使用这一套排版。 */
  color: #1f2329;
  font: 400 16px / 1.5 system-ui, sans-serif;
  min-height: 667px;
  box-shadow: 0 0 14px 0 rgb(0 0 0 / 10%);
  margin: 0 auto;
}

.phone_view--state {
  display: block;
  width: 100%;
}
</style>
