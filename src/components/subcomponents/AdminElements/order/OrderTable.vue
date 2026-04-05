<template>
  <table class="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>订单号</th>
        <th>用户名称</th>
        <th>演出名称</th>
        <th>状态</th>
        <th>操作</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="order in orders" :key="order.id">
        <td>{{ order.id }}</td>
        <td>{{ order.orderNumber }}</td>
        <td>{{ order.userName }}</td>
        <td>{{ order.eventName }}</td>
        <td>{{ order.status }}</td>
        <td>
          <button @click="$emit('view', order)">查看</button>
          <button @click="$emit('edit', order)">修改</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  orders: Array,
})
</script>

<style scoped>
.table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;
}

th,
td {
  padding: 8px;
  border-bottom: 1px solid #eee;
  vertical-align: middle;
}
</style>
