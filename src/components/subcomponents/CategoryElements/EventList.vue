<template>
  <div class="event-list">
    <!-- 排序和翻页控制 -->
    <div class="list-controls">
      <div class="sort-options">
        <button
          v-for="sort in sortOptions"
          :key="sort.value"
          class="sort-btn"
          :class="{ active: currentSort === sort.value }"
          @click="selectSort(sort.value)"
        >
          {{ sort.label }}
        </button>
      </div>
      <div class="pagination-control">
        <button
          class="page-btn prev-btn"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          &lt;
        </button>
        <span class="page-info">{{ currentPage }}/{{ totalPages }}</span>
        <button
          class="page-btn next-btn"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          &gt;
        </button>
      </div>
    </div>

    <!-- 演出列表 -->
    <div class="events-container">
      <div v-for="event in events" :key="event.id" class="event-item">
        <div class="event-image">
          <img :src="event.image" :alt="event.title" class="event-img" />
        </div>
        <div class="event-info">
          <h3 class="event-title">{{ event.title }}</h3>
          <div class="event-artists">
            <span class="label">艺人：</span>
            <span class="value">{{ event.artists }}</span>
          </div>
          <div class="event-location">
            <span class="label">地点：</span>
            <span class="value">{{ event.location }}</span>
          </div>
          <div class="event-time">
            <span class="label">时间：</span>
            <span class="value">{{ event.time }}</span>
          </div>
          <div class="event-price-status">
            <div class="event-price">{{ event.price }}</div>
            <div class="event-status" :class="{ 'on-sale': event.status === '售票中' }">
              {{ event.status }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  category: String,
  filters: Object,
})

const emit = defineEmits(['page-change'])

// 排序选项
const sortOptions = [
  { label: '相关度排序', value: 'relevance' },
  { label: '推荐排序', value: 'recommend' },
  { label: '最近开场', value: 'soon' },
  { label: '最新上架', value: 'new' },
]

// 当前状态
const currentSort = ref('recommend')
const currentPage = ref(1)
const totalPages = ref(160)

// 模拟演出数据
const events = ref([
  {
    id: 1,
    title: '【衢州】2025-2026年浙江卫视跨年晚会',
    artists:
      '张信哲、十个勤天、周传雄、范丞丞、谢可寅、李晨、周震南、关晓彤、吉克隽逸、宋雨琦、孟佳...',
    location: '衢州 | 衢州市体育中心体育场',
    time: '2025.12.31 周三 19:35',
    price: '326-2026 元',
    status: '售票中',
    image: 'https://via.placeholder.com/180x240/ff4081/ffffff?text=演唱会',
  },
  {
    id: 2,
    title: '【佛山】2025-2026 葫芦果音乐节（跨年&新年版）',
    artists:
      '陶喆、梁博、万能青年旅店、TizzyT、JONY J、沙一汀、夏日入侵企画、GALI、李大奔、五条人、Capper...',
    location: '佛山 | 佛山千灯湖音乐秀场',
    time: '2025.12.31-2026.01.01',
    price: '199-699 元',
    status: '售票中',
    image: 'https://via.placeholder.com/180x240/4caf50/ffffff?text=音乐节',
  },
])

// 选择排序方式
const selectSort = (sort) => {
  currentSort.value = sort
  // 这里可以触发数据重新排序
}

// 跳转到指定页面
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    emit('page-change', page)
  }
}

// 监听筛选条件变化
watch(
  () => props.filters,
  () => {
    // 筛选条件变化时重置到第一页
    currentPage.value = 1
    // 这里可以触发数据重新加载
  },
  { deep: true },
)
</script>

<style scoped>
.event-list {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.list-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e8e8e8;
}

.sort-options {
  display: flex;
  gap: 20px;
}

.sort-btn {
  padding: 6px 12px;
  background: none;
  border: none;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  position: relative;
}

.sort-btn:hover {
  color: #ff4081;
}

.sort-btn.active {
  color: #ff1268;
  font-weight: 600;
}

.sort-btn.active::after {
  content: '';
  position: absolute;
  bottom: -16px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 3px;
  background-color: #ff1268;
  border-radius: 2px;
}

.pagination-control {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-btn {
  width: 32px;
  height: 32px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background-color: white;
  color: #333;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.page-btn:hover:not(:disabled) {
  border-color: #ff4081;
  color: #ff4081;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: #666;
}

.events-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.event-item {
  display: flex;
  padding: 20px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  transition: all 0.2s ease;
  gap: 20px;
}

.event-item:hover {
  border-color: #ff4081;
  box-shadow: 0 4px 12px rgba(255, 64, 129, 0.1);
}

.event-image {
  flex-shrink: 0;
  width: 180px;
}

.event-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  border-radius: 6px;
}

.event-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.event-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.event-artists,
.event-location,
.event-time {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
  line-height: 1.5;
}

.label {
  color: #999;
  min-width: 40px;
}

.event-artists .value {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.event-price-status {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.event-price {
  font-size: 18px;
  font-weight: bold;
  color: #ff1268;
}

.event-status {
  padding: 6px 12px;
  background-color: #f5f5f5;
  border-radius: 4px;
  font-size: 14px;
  color: #999;
}

.event-status.on-sale {
  background-color: #fff5f7;
  color: #ff1268;
}
</style>
