<template>
  <div class="dialog-mask">
    <div class="dialog">
      <h3>用户详情</h3>
      <p>ID：{{ user.id }}</p>
      <p>姓名：{{ user.name }}</p>
      <p>手机号：{{ user.phone }}</p>

      <button @click="$emit('close')">关闭</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  user: Object,
})
</script>

<style scoped>
.dialog-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

.dialog {
  background: #fff;
  padding: 20px;
  width: 300px;
  border-radius: 6px;
}
</style>
