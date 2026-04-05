<template>
  <div class="dialog-mask">
    <div class="dialog">
      <h3>订单详情</h3>
      <p>订单号：{{ order.orderNumber }}</p>
      <p>用户：{{ order.userName }}</p>
      <p>演出：{{ order.eventName }}</p>
      <p>状态：{{ order.status }}</p>

      <button @click="$emit('close')">关闭</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  order: Object,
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
