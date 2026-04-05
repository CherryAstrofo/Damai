<template>
  <div class="side-nav">
    <div
      v-for="item in navList"
      :key="item.key"
      class="nav-item"
      :class="{ active: modelValue === item.key }"
      @click="$emit('update:modelValue', item.key)"
    >
      {{ item.label }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

defineEmits(['update:modelValue'])

const navList = [
  { key: 'profile', label: '个人信息' },
  { key: 'account', label: '账号设置' },
  { key: 'orders', label: '订单管理' },
  { key: 'logout', label: '退出登录' },
]
</script>

<style scoped>
.side-nav {
  width: 220px;
  background: #fff;
  border-radius: 6px;
  padding: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.nav-item {
  padding: 14px 24px;
  cursor: pointer;
  color: #333;
  transition: all 0.3s;
}

.nav-item:hover {
  background: #fff0f6;
  color: #ff1268;
}

.nav-item.active {
  color: #ff1268;
  font-weight: 600;
  background: #fff0f6;
  border-right: 3px solid #ff1268;
}
</style>
