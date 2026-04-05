<template>
  <aside class="sidebar">
    <div
      v-for="item in menus"
      :key="item.key"
      class="menu-item"
      :class="{ active: modelValue === item.key }"
      @click="$emit('update:modelValue', item.key)"
    >
      {{ item.label }}
    </div>
    <!-- 登出按钮 -->
    <div class="log-out">
      <RouterLink to="/" class="logout-btn">登出</RouterLink>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  modelValue: String,
})

const menus = [
  { key: 'user', label: '用户管理' },
  { key: 'event', label: '演出管理' },
  { key: 'order', label: '订单管理' },
]
</script>

<style scoped>
.sidebar {
  width: 200px;
  background: #1f2937;
  color: #fff;
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
}

.menu-item {
  padding: 14px 20px;
  cursor: pointer;
}

.menu-item:hover,
.menu-item.active {
  background: #374151;
}

.log-out {
  margin-top: auto;
  padding-bottom: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.logout-btn {
  display: inline-block;
  padding: 8px 20px;
  background-color: #fff;
  color: #1f2937;
  border-radius: 20px;
  font-size: 14px;
  text-decoration: none;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.logout-btn:hover {
  background-color: #f0f0f0;
  color: #374151;
}
</style>
