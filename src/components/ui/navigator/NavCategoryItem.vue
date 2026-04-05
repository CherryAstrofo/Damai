<template>
  <router-link
    :to="`/category/${item.id}`"
    class="nav-category-item"
    :class="{ active: active }"
    @click="$emit('click')"
  >
    <div class="nav-icon-wrapper">
      <!-- 使用img标签加载SVG图片 -->
      <img
        v-if="item.icon"
        :src="item.icon"
        :alt="item.title"
        class="nav-icon"
        @error="handleImageError"
      />
      <!-- 如果图片加载失败，显示文字 -->
      <div v-else class="icon-fallback">
        {{ item.fallbackText || item.title?.charAt(0) || '?' }}
      </div>
    </div>
    <div class="nav-title">{{ item.title }}</div>
  </router-link>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
})

const imageError = ref(false)

// 处理图片加载错误
const handleImageError = () => {
  imageError.value = true
  console.warn(`Failed to load icon for ${props.item.title}: ${props.item.icon}`)
}

defineEmits(['click'])
</script>

<style scoped>
.nav-category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 4px;
  border-radius: 6px;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;
  background: transparent;
  min-width: 0;
}

.nav-category-item:hover {
  transform: translateY(-1px);
}

.nav-category-item.active {
  background-color: #fff5f7;
  position: relative;
}

.nav-category-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 50%;
  height: 2px;
  background: linear-gradient(90deg, #ff1268, #ff4081);
  border-radius: 1px;
}

/* 图标容器 - 没有圆角背景 */
.nav-icon-wrapper {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  flex-shrink: 0;
}

/* SVG图标样式 - 直接显示图标 */
.nav-icon {
  width: 35px;
  height: 35px;
  transition: all 0.2s ease;
  object-fit: contain;
}

/* 激活状态的图标 - 不需要特殊处理，保持原色 */
/* 悬停状态的图标 - 不需要特殊处理，保持原色 */

/* 备用文字图标样式 */
.icon-fallback {
  font-size: 18px;
  font-weight: bold;
  color: #666;
  transition: all 0.2s ease;
}

.nav-category-item.active .icon-fallback {
  color: #ff1268;
}

.nav-category-item:hover .icon-fallback {
  color: #ff4081;
}

.nav-title {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  text-align: center;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
  transition: all 0.2s ease;
}

.nav-category-item.active .nav-title {
  color: #ff1268;
  font-weight: 600;
}

.nav-category-item:hover .nav-title {
  color: #ff4081;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .nav-icon-wrapper {
    width: 36px;
    height: 36px;
  }

  .icon-fallback {
    font-size: 16px;
  }

  .nav-icon {
    width: 20px;
    height: 20px;
  }

  .nav-title {
    font-size: 12px;
  }
}

@media (max-width: 768px) {
  .nav-icon-wrapper {
    width: 44px;
    height: 44px;
  }

  .icon-fallback {
    font-size: 20px;
  }

  .nav-icon {
    width: 24px;
    height: 24px;
  }

  .nav-title {
    font-size: 14px;
  }

  .nav-category-item {
    padding: 10px 4px;
  }
}
</style>
