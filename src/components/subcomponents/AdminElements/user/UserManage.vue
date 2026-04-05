<template>
  <div class="card">
    <h2>用户管理</h2>

    <UserTable :users="users" @view="viewUser" @disable="disableUser" />

    <!-- 分页 -->
    <div class="pagination">
      <button @click="page--" :disabled="page === 1">上一页</button>
      <span>第 {{ page }} 页</span>
      <button @click="page++">下一页</button>
    </div>

    <UserDetailDialog v-if="currentUser" :user="currentUser" @close="currentUser = null" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import UserTable from './UserTable.vue'
import UserDetailDialog from './UserDetailDialog.vue'

const page = ref(1)
const users = ref([])
const currentUser = ref(null)

// 模拟接口
const fetchUsers = () => {
  users.value = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1 + (page.value - 1) * 5,
    name: '用户' + (i + 1),
    phone: '138****8888',
    status: '正常',
  }))
}

watch(page, fetchUsers, { immediate: true })

const viewUser = (user) => {
  currentUser.value = user
}

const disableUser = (user) => {
  user.status = '禁用'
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
