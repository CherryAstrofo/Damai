<template>
  <div class="category-filter">
    <!-- 城市筛选 -->
    <div class="filter-section">
      <div class="filter-label">城市：</div>
      <div class="filter-options">
        <div class="selected-city">
          当前选中城市 <span class="current-city">{{ filters.city }}</span>
        </div>
        <div class="city-list">
          <div class="city-row">
            <button
              v-for="city in popularCities"
              :key="city"
              class="city-btn"
              :class="{ active: filters.city === city }"
              @click="selectCity(city)"
            >
              {{ city }}
            </button>
          </div>
          <div class="city-row">
            <button
              v-for="city in otherCities"
              :key="city"
              class="city-btn"
              :class="{ active: filters.city === city }"
              @click="selectCity(city)"
            >
              {{ city }}
            </button>
            <button class="more-btn">更多</button>
          </div>
        </div>
      </div>
    </div>
    <!-- 分类筛选 -->
    <div class="filter-section">
      <div class="filter-label">分类：</div>
      <div class="filter-options">
        <RouterLink
          v-for="category in categories"
          :key="category.value"
          :to="{ name: category.value ? capitalizeFirstLetter(category.value) : 'Category' }"
          class="category-btn"
          :class="{
            active: isCategoryActive(category.value),
          }"
        >
          {{ category.label }}
        </RouterLink>
      </div>
    </div>

    <!-- 时间筛选 -->
    <div class="filter-section">
      <div class="filter-label">时间：</div>
      <div class="filter-options">
        <button
          v-for="time in timeOptions"
          :key="time.value"
          class="time-btn"
          :class="{ active: filters.time === time.value }"
          @click="selectTime(time.value)"
        >
          {{ time.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const emit = defineEmits(['filter-change'])

const isCategoryActive = (categoryValue) => {
  // 获取对应的路由名称
  const routeName = categoryValue ? capitalizeFirstLetter(categoryValue) : 'Category'
  return route.name === routeName
}

// 筛选状态
const filters = reactive({
  city: '全国',
  category: '',
  time: '',
})

const route = useRoute()

// 热门城市
const popularCities = [
  '成都',
  '北京',
  '上海',
  '西安',
  '苏州',
  '杭州',
  '重庆',
  '洛阳',
  '广州',
  '德阳',
]

// 其他城市
const otherCities = ['阿坝', '长沙', '天津', '南京', '深圳', '厦门', '泉州', '沈阳', '宁波', '武汉']

// 分类选项
const categories = [
  { label: '全部', value: '' },
  { label: '二次元', value: 'anime' },
  { label: '演唱会', value: 'concert' },
  { label: '舞蹈', value: 'dance' },
  { label: '展览', value: 'exhibition' },
  { label: '儿童', value: 'kids' },
  { label: '音乐', value: 'music' },
  { label: '曲艺', value: 'quyi' },
  { label: '体育', value: 'sports' },
  { label: '戏剧', value: 'theater' },
  { label: '旅游', value: 'travel' },
]

// 时间选项
const timeOptions = [
  { label: '全部', value: '' },
  { label: '今天', value: 'today' },
  { label: '明天', value: 'tomorrow' },
  { label: '本周末', value: 'weekend' },
  { label: '一个月内', value: 'month' },
  { label: '按日历', value: 'calendar' },
]

// 选择城市
const selectCity = (city) => {
  filters.city = city
  emit('filter-change', { city })
}

// 选择时间
const selectTime = (time) => {
  filters.time = time
  emit('filter-change', { time })
}

// 小写转大写首字母的辅助方法
const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1)
}
</script>

<style scoped>
.category-filter {
  background-color: white;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid #e8e8e8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.filter-section {
  display: flex;
  align-items: flex-start;
  margin-bottom: 25px;
}

.filter-section:last-child {
  margin-bottom: 0;
}

.filter-label {
  width: 80px;
  font-size: 14px;
  color: #666;
  font-weight: 500;
  flex-shrink: 0;
  padding-top: 8px;
}

.filter-options {
  flex: 1;
}

.selected-city {
  background-color: #f8f9fa;
  padding: 8px 12px;
  border-radius: 4px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
}

.current-city {
  color: #ff1268;
  font-weight: 600;
  margin-left: 5px;
}

.city-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.city-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.city-btn,
.category-btn,
.time-btn {
  padding: 6px 12px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background-color: white;
  color: #333;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.city-btn:hover,
.category-btn:hover,
.time-btn:hover {
  border-color: #ff4081;
  color: #ff4081;
}

.city-btn.active,
.category-btn.active,
.time-btn.active {
  background-color: #fff5f7;
  border-color: #ff1268;
  color: #ff1268;
  font-weight: 500;
}

.more-btn {
  padding: 6px 12px;
  border: 1px solid #e8e8e8;
  border-radius: 4px;
  background-color: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
}

.more-btn:hover {
  border-color: #ff4081;
  color: #ff4081;
}

.category-btn,
.time-btn {
  margin-right: 8px;
  margin-bottom: 8px;
}
</style>
