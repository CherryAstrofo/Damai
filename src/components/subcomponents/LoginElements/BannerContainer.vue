<template>
  <div class="banner-container">
    <div class="banner-placeholder">
      <img :src="image" alt="Banner Image" />
    </div>
  </div>
</template>

<script setup>
import Daimai from '@/img/banners/Daimai.webp'

const image = Daimai
</script>

<style scoped>
.banner-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  max-width: 800px; /* 增加最大宽度 */
  margin-right: 60px;
  margin-top: 55px;
}

.banner-placeholder {
  width: 100%;
  height: 500px; /* 增加高度 */
  background: rgba(255, 18, 104, 0.1);
  border: 3px solid rgba(255, 18, 104, 0.5); /* 改为实线边框，增加边框宽度 */
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.banner-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 9px; /* 与容器边框保持协调 */
}
</style>
