<template>
  <div class="dropdown-container" @mouseover="isHovered = true" @mouseleave="isHovered = false">
    <!-- 触发按钮（登录按钮）通过插槽传递 -->
    <div>
      <slot name="button"></slot>
      <!-- 登录按钮插槽 -->
    </div>

    <!-- 下拉菜单，只有当 isHovered 为 true 时才显示 -->
    <div v-if="isHovered" class="dropdown-menu">
      <RouterLink to="/personal" class="dropdown-item">个人信息</RouterLink>
      <RouterLink to="/personal" class="dropdown-item">账号设置</RouterLink>
      <RouterLink to="/personal" class="dropdown-item">订单管理</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isHovered = ref(false) // 控制菜单显示状态
</script>

<style scoped>
/* 下拉菜单容器样式 */
.dropdown-container {
  position: relative;
  display: inline-block;
}

/* 下拉菜单样式 */
.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 200px;
  z-index: 100;
  padding: 10px 0;
  display: flex;
  flex-direction: column;
  justify-content: center; /* 使文本垂直居中 */
  align-items: center; /* 使文本水平居中 */
}

/* 下拉菜单项 */
.dropdown-item {
  padding: 8px 20px;
  color: #333;
  cursor: pointer;
  font-size: 13px; /* 调小文本大小 */
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
  width: 100%; /* 使每个菜单项宽度充满下拉菜单 */
  text-align: center; /* 使文本居中 */
  text-decoration: none; /* 移除链接下划线 */
}

.dropdown-item:hover {
  background-color: #f0f0f0;
  color: #ff1268; /* 鼠标悬停时变红色 */
}

/* 响应式处理 */
@media (max-width: 768px) {
  .dropdown-menu {
    width: 100%;
    left: 0;
  }

  .dropdown-item {
    font-size: 12px; /* 在小屏幕下调整字体大小 */
    padding: 10px 0; /* 增大点击区域 */
  }
}
</style>
