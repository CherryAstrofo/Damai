<template>
  <div class="card">
    <h2>演出管理</h2>

    <EventTable :events="events" @view="viewEvent" @edit="editEvent" />

    <!-- 分页 -->
    <div class="pagination">
      <button @click="page--" :disabled="page === 1">上一页</button>
      <span>第 {{ page }} 页</span>
      <button @click="page++">下一页</button>
    </div>

    <EventEditDialog v-if="currentEvent" :event="currentEvent" @close="currentEvent = null" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import EventTable from './EventTable.vue'
import EventEditDialog from './EventEditDialog.vue'

const page = ref(1)
const events = ref([])
const currentEvent = ref(null)

// 模拟接口
const fetchEvents = () => {
  events.value = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1 + (page.value - 1) * 5,
    name: '演出' + (i + 1),
    date: '2026-01-0' + (i + 1),
    location: '地点' + (i + 1),
  }))
}

watch(page, fetchEvents, { immediate: true })

const viewEvent = (event) => {
  currentEvent.value = event
}

const editEvent = (event) => {
  currentEvent.value = event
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
