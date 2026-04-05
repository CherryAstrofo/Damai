<template>
  <div class="city-selector" ref="containerRef">
    <!-- 当前城市显示 -->
    <div class="current-city" @click="toggleDropdown">
      <span class="city-icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ff1268"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
          <path
            d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"
          />
        </svg>
      </span>
      <span class="city-name">{{ selectedCity.name }}</span>
      <span class="arrow-icon" :class="{ 'rotate-180': isDropdownOpen }">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="#666"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M6 9l6 6l6 -6" />
        </svg>
      </span>
    </div>

    <!-- 城市选择下拉框 -->
    <div v-if="isDropdownOpen" class="city-dropdown">
      <!-- 搜索框 -->
      <div class="search-box">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="搜索城市"
          class="search-input"
          @input="handleSearch"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#999"
          stroke-width="2"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
          <path d="M21 21l-6 -6" />
        </svg>
      </div>

      <!-- 城市列表 -->
      <div class="city-list-container" ref="listContainerRef">
        <!-- 热门城市 -->
        <div v-if="showHotCities" class="hot-cities">
          <div class="section-title">热门城市</div>
          <div class="city-grid">
            <div
              v-for="city in hotCities"
              :key="city.code"
              class="city-item"
              :class="{ active: city.code === selectedCity.code }"
              @click="selectCity(city)"
            >
              {{ city.name }}
            </div>
          </div>
        </div>

        <!-- 所有城市 -->
        <div class="all-cities">
          <div class="section-title">所有城市</div>
          <div class="city-list">
            <div
              v-for="city in filteredCities"
              :key="city.code"
              class="city-item"
              :class="{ active: city.code === selectedCity.code }"
              @click="selectCity(city)"
            >
              {{ city.name }}
            </div>
          </div>
        </div>

        <!-- 无搜索结果 -->
        <div v-if="hasNoResults" class="no-results">未找到相关城市</div>
      </div>

      <!-- 当前定位 -->
      <div v-if="positionCity && !searchQuery" class="position-section">
        <div class="section-title">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ff1268"
            stroke-width="2"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
            <path d="M12 12m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
            <path d="M12 12l3 3" />
          </svg>
          当前定位
        </div>
        <div class="position-city" @click="selectCity(positionCity)">
          {{ positionCity.name }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { simpleCities } from '@/types/cityType'

const props = defineProps({
  // 初始城市
  initialCity: {
    type: String,
    default: '北京',
  },
  // 是否显示定位功能
  showLocation: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['change'])

// 响应式数据
const isDropdownOpen = ref(false)
const searchQuery = ref('')
const selectedCity = ref({})
const positionCity = ref(null)
const containerRef = ref(null)

// 计算属性
const hotCities = computed(() => simpleCities.slice(0, 8)) // 前8个作为热门城市

const filteredCities = computed(() => {
  if (!searchQuery.value) return simpleCities

  const query = searchQuery.value.toLowerCase()
  return simpleCities.filter(
    (city) => city.name.toLowerCase().includes(query) || city.pinyin?.includes(query),
  )
})

const showHotCities = computed(() => {
  return !searchQuery.value && hotCities.value.length > 0
})

const hasNoResults = computed(() => {
  return searchQuery.value && filteredCities.value.length === 0
})

// 方法
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const selectCity = (city) => {
  selectedCity.value = city
  isDropdownOpen.value = false
  searchQuery.value = ''
  emit('change', city)

  // 保存到本地存储
  localStorage.setItem('selectedCity', JSON.stringify(city))
}

const handleSearch = () => {
  // 搜索逻辑已在计算属性中处理
}

const getCurrentLocation = () => {
  if (!props.showLocation) return

  // 模拟定位
  setTimeout(() => {
    positionCity.value = { code: '110000', name: '北京' }
  }, 300)
}

const handleClickOutside = (event) => {
  if (containerRef.value && !containerRef.value.contains(event.target)) {
    isDropdownOpen.value = false
    searchQuery.value = ''
  }
}

// 生命周期
onMounted(() => {
  // 初始化城市
  const savedCity = localStorage.getItem('selectedCity')
  if (savedCity) {
    selectedCity.value = JSON.parse(savedCity)
  } else {
    const defaultCity =
      simpleCities.find((city) => city.name === props.initialCity) || simpleCities[0]
    selectedCity.value = defaultCity
  }

  // 获取定位
  getCurrentLocation()

  // 添加事件监听
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.city-selector {
  position: relative;
  font-size: 14px;
  user-select: none;
}

.current-city {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #fff;
}

.current-city:hover {
  background: #f8f8f8;
}

.city-icon {
  display: flex;
  align-items: center;
}

.city-name {
  font-weight: 500;
  color: #333;
}

.arrow-icon {
  display: flex;
  align-items: center;
  transition: transform 0.3s ease;
}

.arrow-icon.rotate-180 {
  transform: rotate(180deg);
}

/* 下拉框样式 */
.city-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 320px;
  max-height: 400px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: dropdown-appear 0.2s ease;
}

@keyframes dropdown-appear {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 搜索框 */
.search-box {
  display: flex;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #eee;
  background: #f8f8f8;
}

.search-input {
  flex: 1;
  padding: 8px 40px 8px 12px; /* 增加右边内边距 */
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
  background: #fff;
}

.search-box svg {
  position: absolute;
  right: 25px; /* 离右边更远 */
  pointer-events: none; /* 点击穿透到输入框 */
}

.search-input:focus {
  border-color: #ff1268;
}

.search-box svg {
  margin-left: -30px;
}

/* 城市列表容器 */
.city-list-container {
  flex: 1;
  overflow-y: auto;
  padding: 0 12px;
}

/* 热门城市 */
.hot-cities {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.section-title {
  font-size: 13px;
  color: #666;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.city-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

/* 所有城市 */
.all-cities {
  padding: 12px 0;
}

.city-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

/* 城市项通用样式 */
.city-item {
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
}

.city-item:hover {
  background: #f0f0f0;
  color: #ff1268;
}

.city-item.active {
  background: #fff0f5;
  color: #ff1268;
  font-weight: 500;
}

/* 定位部分 */
.position-section {
  padding: 12px;
  border-top: 1px solid #eee;
  background: #f8f8f8;
}

.position-city {
  padding: 10px 16px;
  background: #fff;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid #eee;
  text-align: center;
}

.position-city:hover {
  background: #f0f0f0;
  color: #ff1268;
  border-color: #ffd6e4;
}

/* 无搜索结果 */
.no-results {
  padding: 40px 0;
  text-align: center;
  color: #999;
  font-size: 14px;
}

/* 滚动条样式 */
.city-list-container::-webkit-scrollbar {
  width: 6px;
}

.city-list-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.city-list-container::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}

.city-list-container::-webkit-scrollbar-thumb:hover {
  background: #aaa;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .city-dropdown {
    width: 280px;
    left: -120px;
  }

  .city-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .city-list {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
