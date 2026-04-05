<template>
  <nav class="nav">
    <RouterLink
      v-for="item in navItems"
      :key="item.path"
      :to="item.path"
      class="nav-item"
      :class="{ active: isActive(item) }"
    >
      {{ item.name }}
    </RouterLink>
  </nav>
</template>

<script setup>
import { RouterLink, useRoute } from 'vue-router'

const $route = useRoute()

const navItems = [
  { name: '首页', path: '/' },
  { name: '分类', path: '/category' },
]

const isActive = (item) => {
  if (item.path === '/') {
    return $route.path === '/'
  }
  return $route.path.includes(item.path)
}
</script>

<style scoped>
.nav {
  display: flex;
  gap: 16px;
}

.nav-item {
  color: #333;
  text-decoration: none;
  font-size: 16px;
  padding: 8px 0;
  position: relative;
  cursor: pointer;
  transition: color 0.3s ease;
}

.nav-item:hover {
  color: #ff4081;
}

.nav-item.active {
  color: #ff1268;
  font-weight: 600;
}

.nav-item.active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #ff1268;
  border-radius: 2px;
  animation: slideIn 0.3s ease;
}

/* 移除默认的 router-link 激活样式 */
:deep(.router-link-active),
:deep(.router-link-exact-active) {
  text-decoration: none;
}

/* 动画效果 */
@keyframes slideIn {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .nav {
    gap: 12px;
  }

  .nav-item {
    font-size: 14px;
  }
}
</style>
