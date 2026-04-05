<template>
  <div class="search-input-wrapper">
    <div class="search-input">
      <input
        ref="inputRef"
        :value="modelValue"
        @input="handleInput"
        @keyup.enter="handleEnter"
        @focus="handleFocus"
        @blur="handleBlur"
        :placeholder="placeholder"
        class="search-input-field"
      />
      <button
        v-if="showClear && modelValue"
        @click="handleClear"
        class="clear-button"
        type="button"
      ></button>
      <!-- 使用 router-link 包裹搜索按钮 -->
      <router-link
        v-if="modelValue.trim()"
        :to="getSearchRoute()"
        class="search-button-link"
        @click="handleRouterSearch"
      >
        <button class="search-button" type="button">
          <span class="search-icon"
            ><el-icon><Search /></el-icon
          ></span>
          <span class="search-text">搜索</span>
        </button>
      </router-link>
      <!-- 当输入为空时，显示禁用的按钮 -->
      <button v-else class="search-button" disabled type="button">
        <span class="search-icon"
          ><el-icon><Search /></el-icon
        ></span>
        <span class="search-text">搜索</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { searchShows } from '@/api/show'

const router = useRouter()

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '搜索...',
  },
  showClear: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['update:modelValue', 'search', 'focus', 'blur', 'clear', 'enter'])

const inputRef = ref(null)

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
}

const handleEnter = async () => {
  if (props.modelValue.trim()) {
    // 触发搜索事件
    emit('enter', props.modelValue)

    // 可以在这里先调用API获取搜索结果，然后跳转
    try {
      const response = await searchShows({
        keyword: props.modelValue,
        city: '深圳市',
      })

      if (response.data.code === 1) {
        // 跳转到搜索结果页
        router.push(getSearchRoute())
      }
    } catch (error) {
      console.error('搜索失败:', error)
      // 即使API失败，也允许跳转
      router.push(getSearchRoute())
    }
  }
}

const handleRouterSearch = (event) => {
  if (props.modelValue.trim()) {
    emit('search', props.modelValue)
  }
}

const handleSearchClick = () => {
  if (props.modelValue.trim()) {
    emit('search', props.modelValue)
  }
}

const handleClear = () => {
  emit('update:modelValue', '')
  emit('clear')
  focusInput()
}

const handleFocus = (event) => {
  emit('focus', event)
}

const handleBlur = (event) => {
  emit('blur', event)
}

// 获取搜索路由 - 这里可以根据需要配置路径和参数
const getSearchRoute = () => {
  return {
    path: '/category',
    query: {
      q: props.modelValue,
      source: 'search_input',
      // 可以添加城市参数
      city: '深圳市', // 可以从store获取
    },
  }
}

// 公开方法
const focusInput = () => {
  inputRef.value?.focus()
}

defineExpose({
  focusInput,
})
</script>

<style scoped>
.search-input-wrapper {
  font-size: 1rem;
}

.search-input {
  display: flex;
  width: 360px;
  height: 36px;
  border: 2px solid #ff1268;
  border-radius: 18px;
  overflow: hidden;
  background: white;
  position: relative;
}

.search-input-field {
  flex: 1;
  padding: 0 14px;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
}

.clear-button {
  position: absolute;
  right: 80px;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  border: none;
  background: #ccc;
  border-radius: 50%;
  color: white;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10px;
  transition: background-color 0.2s;
}

.clear-button:hover {
  background: #999;
}

.search-button-link {
  text-decoration: none;
  display: block;
}

.search-button {
  width: 80px;
  height: 100%;
  border: none;
  background: #ff1268;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.search-button:hover:not(:disabled) {
  background-color: #e0115c;
}

.search-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: #ff1268; /* 保持相同的背景色 */
}

.search-icon {
  width: 18px;
  text-align: center;
  font-size: 18px;
  color: #ffffff;
}

.search-text {
  font-size: 14px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .search-input {
    width: 280px;
  }
}
</style>
