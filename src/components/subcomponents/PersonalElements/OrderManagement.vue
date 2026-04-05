<template>
  <div>
    <h2 class="title">历史订单</h2>

    <!-- 订单列表 -->
    <div v-for="order in paginatedOrders" :key="order.id" class="order-card">
      <div class="order-info">
        <div><strong>订单号：</strong>{{ order.id }}</div>
        <div><strong>状态：</strong>{{ order.status }}</div>
        <div><strong>收货地址：</strong>{{ order.address }}</div>
        <div class="order-actions">
          <button
            @click="editAddress(order)"
            class="edit-address-btn"
            :disabled="order.status === '已取消'"
          >
            修改地址
          </button>
          <button
            @click="cancelOrder(order)"
            class="cancel-order-btn"
            :disabled="order.status === '已完成' || order.status === '已取消'"
          >
            {{ order.status === '已取消' ? '已取消' : '取消订单' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 分页 -->
    <div class="pagination">
      <button @click="currentPage--" :disabled="currentPage === 1" class="pagination-btn">
        上一页
      </button>
      <span class="page-info">第 {{ currentPage }} / {{ totalPages }} 页</span>
      <button @click="currentPage++" :disabled="currentPage === totalPages" class="pagination-btn">
        下一页
      </button>
    </div>

    <!-- 编辑地址表单 -->
    <h3 class="subtitle" v-if="selectedOrder">编辑收货地址</h3>
    <div v-if="selectedOrder" class="address-form">
      <input v-model="selectedOrder.address" placeholder="请输入新地址" />
      <button @click="saveAddress" class="save-address-btn">保存地址</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// 订单数据类型
interface Order {
  id: string
  status: string
  address: string
}

const orders = ref<Order[]>([
  { id: '12345', status: '已完成', address: '北京市朝阳区' },
  { id: '67890', status: '待发货', address: '上海市浦东新区' },
  { id: '54321', status: '待付款', address: '广州市天河区' },
  { id: '09876', status: '已取消', address: '深圳市南山区' },
  { id: '13579', status: '待发货', address: '杭州市西湖区' },
])

const selectedOrder = ref<Order | null>(null)

// 分页相关
const pageSize = ref(2) // 每页显示数量
const currentPage = ref(1) // 当前页码

// 计算当前页显示的订单
const paginatedOrders = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return orders.value.slice(start, end)
})

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(orders.value.length / pageSize.value)
})

// 修改地址
const editAddress = (order: Order) => {
  if (order.status === '已取消') {
    alert('已取消的订单不能修改地址')
    return
  }
  selectedOrder.value = { ...order }
}

// 保存地址
const saveAddress = () => {
  if (selectedOrder.value) {
    const index = orders.value.findIndex((item) => item.id === selectedOrder.value!.id)
    if (index !== -1) {
      orders.value[index]!.address = selectedOrder.value.address
      alert('地址已保存：' + selectedOrder.value.address)
    }
    selectedOrder.value = null
  }
}

// 取消订单
const cancelOrder = (order: Order) => {
  if (order.status === '已完成') {
    alert('已完成订单不能取消')
    return
  }
  if (order.status === '已取消') {
    alert('订单已取消')
    return
  }

  if (confirm(`确定要取消订单 ${order.id} 吗？`)) {
    const index = orders.value.findIndex((item) => item.id === order.id)
    if (index !== -1) {
      orders.value[index]!.status = '已取消'
      alert('订单已取消')
    }
  }
}
</script>

<style scoped>
.title {
  font-size: 18px;
  margin-bottom: 20px;
}

.order-card {
  background: #fff;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.order-info {
  display: flex;
  flex-direction: column;
}

.order-actions {
  display: flex;
  gap: 12px;
  margin-top: 10px;
}

.edit-address-btn {
  background-color: #ff1268;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  border: none;
}

.cancel-order-btn {
  background-color: #6c757d;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  border: none;
}

.edit-address-btn:disabled,
.cancel-order-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.subtitle {
  margin-top: 30px;
  font-size: 16px;
}

.address-form {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.address-form input {
  flex: 1;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.save-address-btn {
  background-color: #007bff;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  border: none;
}

/* 分页样式 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
  padding: 16px 0;
}

.pagination-btn {
  background-color: #f8f9fa;
  color: #333;
  padding: 8px 16px;
  border-radius: 4px;
  border: 1px solid #ddd;
  cursor: pointer;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: #666;
}
</style>
