<template>
  <div class="card">
    <h2>订单管理</h2>

    <OrderTable :orders="orders" @view="viewOrder" @edit="editOrder" />

    <!-- 分页 -->
    <div class="pagination">
      <button @click="page--" :disabled="page === 1">上一页</button>
      <span>第 {{ page }} 页</span>
      <button @click="page++">下一页</button>
    </div>

    <OrderDetailDialog v-if="currentOrder" :order="currentOrder" @close="currentOrder = null" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import OrderTable from './OrderTable.vue'
import OrderDetailDialog from './OrderDetailDialog.vue'

const page = ref(1)
const orders = ref([])
const currentOrder = ref(null)

// 模拟接口
const fetchOrders = () => {
  orders.value = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1 + (page.value - 1) * 5,
    orderNumber: 'ORD' + (i + 1 + (page.value - 1) * 5),
    userName: '用户' + (i + 1),
    eventName: '演出' + (i + 1),
    status: '待处理',
  }))
}

watch(page, fetchOrders, { immediate: true })

const viewOrder = (order) => {
  currentOrder.value = order
}

const editOrder = (order) => {
  currentOrder.value = order
}
</script>

<style scoped>
.card {
  background: #fff;
  padding: 20px;
  border-radius: 6px;
}

.pagination {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.pagination button {
  padding: 8px 16px;
  margin: 0 20px; /* 加宽两侧外边距 */
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.pagination button:disabled {
  background-color: #ddd;
  cursor: not-allowed;
}

.pagination button:hover:not(:disabled) {
  background-color: #45a049;
}
</style>
