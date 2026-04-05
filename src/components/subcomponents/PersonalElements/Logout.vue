<template>
  <div class="logout-panel">
    <p>确定要退出当前账号吗？</p>
    <button class="logout-btn" @click="logout">确认退出</button>
    <button class="cancel-btn" @click="cancelLogout">取消</button>
  </div>
</template>

<script setup lang="ts">
const logout = () => {
  // 清除 token 等认证信息
  alert('已退出登录')
  // 跳转到登录页面
  // router.push('/login')
}

const cancelLogout = () => {
  alert('已取消退出')
}
</script>

<style scoped>
.logout-panel {
  text-align: center;
}

.logout-btn {
  background-color: #ff1268;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-btn {
  background-color: #ddd;
  color: #333;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}
</style>
