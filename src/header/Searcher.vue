<template>
  <div class="search-container">
    <!-- 输入框组件 -->
    <SearchInput
      ref="inputRef"
      v-model="keyword"
      :placeholder="placeholder"
      @input="handleInputChange"
      @enter="handleEnter"
      @focus="showSuggestions = true"
      @blur="handleBlur"
      @keydown="handleInputKeyDown"
    />

    <!-- 搜索建议组件 -->
    <SearchSuggestions
      ref="suggestionsRef"
      v-if="showSuggestions"
      :search-keyword="keyword"
      @select-suggestion="handleSuggestionSelect"
      class="suggestions-container"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SearchInput from './search-box/SearchInput.vue'
import SearchSuggestions from './search-box/SearchSuggestions.vue'

const router = useRouter()

const props = defineProps({
  placeholder: {
    type: String,
    default: '搜索明星、演出、体育赛事',
  },
})

const emit = defineEmits(['search'])

const keyword = ref('')
const showSuggestions = ref(false)
const inputRef = ref(null)
const suggestionsRef = ref(null)

// 处理输入变化
const handleInputChange = (value) => {
  keyword.value = value
  showSuggestions.value = true
}

// 处理搜索建议选择
const handleSuggestionSelect = (suggestion) => {
  keyword.value = suggestion.text
  showSuggestions.value = false
}

// 处理 Enter 键按下
const handleEnter = (searchValue) => {
  const searchKeyword = searchValue || keyword.value
  if (searchKeyword.trim()) {
    // 跳转到分类页面
    navigateToCategory(searchKeyword)
  }
}

// 导航到分类页面
const navigateToCategory = (searchKeyword, categoryType = null) => {
  router.push({
    path: '/category',
    query: {
      q: searchKeyword,
      type: categoryType || '',
      source: 'search',
    },
  })
}

// 处理输入框失去焦点
const handleBlur = () => {
  // 延迟隐藏建议列表，给点击建议项留出时间
  setTimeout(() => {
    showSuggestions.value = false
  }, 200)
}

// 处理键盘事件
const handleInputKeyDown = (event) => {
  if (showSuggestions.value && suggestionsRef.value) {
    suggestionsRef.value.handleKeyDown(event)
  }
}

// 聚焦输入框
const focusInput = () => {
  inputRef.value?.focusInput()
}

// 暴露方法给父组件
defineExpose({
  focusInput,
})
</script>

<style scoped>
.search-container {
  position: relative;
  display: inline-block;
}

.suggestions-container {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 1000;
  margin-top: 8px;
}
</style>
