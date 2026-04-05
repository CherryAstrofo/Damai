<template>
  <div class="search-suggestions">
    <div class="suggestions-header">
      <span class="suggestions-title">热门搜索</span>
    </div>
    <ul class="suggestions-list">
      <li
        v-for="(suggestion, index) in displayedSuggestions"
        :key="index"
        @mouseenter="hoverIndex = index"
        :class="{ hovered: hoverIndex === index }"
        class="suggestion-item"
      >
        <router-link
          :to="getCategoryLink(suggestion)"
          class="suggestion-link"
          @click="handleClick(suggestion)"
        >
          <span class="suggestion-icon" :class="getIconClass(suggestion.type)">
            {{ getIcon(suggestion.type) }}
          </span>
          <span class="suggestion-text">{{ suggestion.text }}</span>
          <span v-if="suggestion.type" class="suggestion-type">
            {{ suggestion.type }}
          </span>
        </router-link>
      </li>
    </ul>

    <!-- 如果没有搜索结果时的占位提示 -->
    <div v-if="searchKeyword && filteredSuggestions.length === 0" class="no-suggestions">
      <div class="no-suggestions-icon">😕</div>
      <div class="no-suggestions-text">没有找到"{{ searchKeyword }}"的相关建议</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getSearchSuggestions, getHotSearches, getCategoryRouteFromSuggestion } from '@/api/show'

const router = useRouter()

const props = defineProps({
  searchKeyword: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['select-suggestion'])

const hoverIndex = ref(-1)
const suggestions = ref([]) // 改为响应式数据
const loading = ref(false)

// 监听搜索关键词变化，获取建议
const fetchSuggestions = async () => {
  if (!props.searchKeyword.trim()) {
    // 无关键词时获取热门搜索
    loading.value = true
    try {
      suggestions.value = await getHotSearches('深圳市') // 可以传入默认城市
    } finally {
      loading.value = false
    }
    return
  }

  loading.value = true
  try {
    suggestions.value = await getSearchSuggestions(
      props.searchKeyword,
      '深圳市', // 可以从父组件传入或从store获取
    )
  } finally {
    loading.value = false
  }
}

// 监听关键词变化
watch(
  () => props.searchKeyword,
  () => {
    fetchSuggestions()
  },
  { immediate: true },
)

// 组件挂载时获取一次
onMounted(() => {
  fetchSuggestions()
})

// 最终显示的搜索建议
const displayedSuggestions = computed(() => {
  return suggestions.value
})

// 获取分类页面的路由链接
const getCategoryLink = (suggestion) => {
  return getCategoryRouteFromSuggestion(suggestion)
}

// 处理点击建议
const handleClick = (suggestion) => {
  emit('select-suggestion', suggestion)
  // 触发路由跳转
  router.push(getCategoryLink(suggestion))
}

// 获取图标 (如果API返回的数据没有icon，使用这个方法)
const getIcon = (type) => {
  const iconMap = {
    演唱会: '🎤',
    体育: '⚽',
    音乐: '🎵',
    音乐节: '🎷',
    展会: '🎪',
    曲艺: '🎭',
    话剧: '🎬',
    电竞: '🎮',
    电影: '🎬',
    电视剧: '📺',
    综艺: '📹',
  }
  return iconMap[type] || '🔍'
}

// 清空hover状态
const clearHover = () => {
  hoverIndex.value = -1
}

// 键盘导航方法
const handleKeyDown = (event) => {
  const { key } = event
  const suggestions = displayedSuggestions.value

  if (key === 'ArrowDown') {
    event.preventDefault()
    hoverIndex.value = Math.min(hoverIndex.value + 1, suggestions.length - 1)
  } else if (key === 'ArrowUp') {
    event.preventDefault()
    hoverIndex.value = Math.max(hoverIndex.value - 1, -1)
  } else if (key === 'Enter' && hoverIndex.value >= 0) {
    event.preventDefault()
    const suggestion = suggestions[hoverIndex.value]
    handleClick(suggestion)
    // 触发路由跳转
    router.push(getCategoryLink(suggestion))
  }
}

// 暴露方法给父组件
defineExpose({
  handleKeyDown,
  clearHover,
})
</script>

<style scoped>
.search-suggestions {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-top: 4px;
  max-height: 400px;
  overflow-y: auto;
  z-index: 1000;
}

.suggestions-header {
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.suggestions-title {
  font-size: 12px;
  color: #999;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.suggestions-list {
  list-style: none;
  margin: 0;
  padding: 8px 0;
}

.suggestion-item {
  cursor: pointer;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

.suggestion-item:hover,
.suggestion-item.hovered {
  background-color: #f8f9fa;
  border-left-color: #ff1268;
}

.suggestion-link {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  text-decoration: none;
  color: inherit;
  width: 100%;
  height: 100%;
}

.suggestion-icon {
  margin-right: 12px;
  font-size: 16px;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
}

.icon-concert {
  background-color: #fff0f5;
  color: #ff1268;
}

.icon-sports {
  background-color: #f0f8ff;
  color: #1890ff;
}

.icon-music {
  background-color: #f9f0ff;
  color: #722ed1;
}

.icon-festival {
  background-color: #fff7e6;
  color: #fa8c16;
}

.icon-exhibition {
  background-color: #f6ffed;
  color: #52c41a;
}

.icon-esports {
  background-color: #f0f0ff;
  color: #2f54eb;
}

.icon-default {
  background-color: #fafafa;
  color: #666;
}

.suggestion-text {
  flex: 1;
  font-size: 14px;
  color: #333;
  font-weight: 400;
}

.suggestion-type {
  font-size: 12px;
  color: #666;
  padding: 2px 8px;
  background: #f5f5f5;
  border-radius: 12px;
  font-weight: 400;
}

.no-suggestions {
  padding: 32px 20px;
  text-align: center;
  color: #999;
}

.no-suggestions-icon {
  font-size: 32px;
  margin-bottom: 12px;
  opacity: 0.6;
}

.no-suggestions-text {
  font-size: 14px;
  line-height: 1.4;
}

/* 滚动条样式 */
.search-suggestions::-webkit-scrollbar {
  width: 6px;
}

.search-suggestions::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.search-suggestions::-webkit-scrollbar-thumb {
  background: #ddd;
  border-radius: 3px;
}

.search-suggestions::-webkit-scrollbar-thumb:hover {
  background: #ccc;
}
</style>
