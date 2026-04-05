<template>
  <div class="login-header">
    <h1 class="title">大麦 | 买票上大麦</h1>
    <div class="login-tabs">
      <button
        class="tab-item"
        :class="{ active: activeTab === 'password' }"
        @click="$emit('tab-change', 'password')"
      >
        密码登录
      </button>
      <button
        class="tab-item"
        :class="{ active: activeTab === 'sms' }"
        @click="$emit('tab-change', 'sms')"
      >
        短信登录
      </button>
      <button
        class="tab-item"
        :class="{ active: activeTab === 'qrcode' }"
        @click="$emit('tab-change', 'qrcode')"
      >
        扫码登录
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  activeTab: {
    type: String,
    required: true,
  },
})

defineEmits(['tab-change'])
</script>

<style scoped>
.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.title {
  color: #ff1268;
  font-size: 24px;
  margin-bottom: 30px;
  font-weight: 600;
}

.login-tabs {
  display: flex;
  border-bottom: 1px solid #e8e8e8;
  margin-bottom: 30px;
}

.tab-item {
  flex: 1;
  padding: 12px;
  background: none;
  border: none;
  color: #666;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.tab-item:hover {
  color: #ff1268;
}

.tab-item.active {
  color: #ff1268;
  font-weight: 500;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: #ff1268;
}
</style>
