<template>
  <table class="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>用户名</th>
        <th>手机号</th>
        <th>状态</th>
        <th>操作</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in users" :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.phone }}</td>
        <td>{{ user.status }}</td>
        <td>
          <button @click="$emit('view', user)">查看</button>
          <button @click="$emit('disable', user)">禁用</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  users: Array,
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
