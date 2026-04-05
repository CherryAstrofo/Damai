<template>
  <table class="table">
    <thead>
      <tr>
        <th>ID</th>
        <th>演出名称</th>
        <th>演出日期</th>
        <th>地点</th>
        <th>操作</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="event in events" :key="event.id">
        <td>{{ event.id }}</td>
        <td>{{ event.name }}</td>
        <td>{{ event.date }}</td>
        <td>{{ event.location }}</td>
        <td>
          <button @click="$emit('view', event)">查看</button>
          <button @click="$emit('edit', event)">修改</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  events: Array,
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
