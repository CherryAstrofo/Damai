<template>
  <header class="header">
    <div class="header-inner">
      <!-- 左侧 -->
      <div class="left">
        <HeaderLogo />
        <CitySelector :initial-city="defaultCity" @change="handleCityChange" />
        <HeaderNav />
      </div>

      <!-- 中间搜索 -->
      <Searcher />

      <!-- 右侧 -->
      <Actions />
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import HeaderLogo from './HeaderLogo.vue'
import CitySelector from './CitySelector.vue'
import HeaderNav from './HeaderNav.vue'
import Searcher from './Searcher.vue'
import Actions from './Actions.vue'

const defaultCity = ref('北京')

const handleCityChange = (city) => {
  console.log('城市已切换:', city)
  // 这里可以触发全局状态更新、重新获取数据等
  // 例如：store.dispatch('updateCity', city)
}
</script>

<style scoped>
.header {
  font-size: 1.2rem;
  height: 64px;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.header-inner {
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 左侧 */
.left {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .header-inner {
    padding: 0 15px;
  }
}
</style>
