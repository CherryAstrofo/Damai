<template>
  <nav class="navigation-bar">
    <div class="nav-container">
      <div class="nav-category-grid">
        <NavCategoryItem
          v-for="item in navItems"
          :key="item.id"
          :item="item"
          :active="activeCategory === item.id"
          @click="handleItemClick(item.id)"
        />
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import NavCategoryItem from './NavCategoryItem.vue'

// 导入SVG图片作为图片路径
// 假设使用静态资源路径
const iconBasePath = '/src/img/icons/'

const route = useRoute()
const activeCategory = ref('')

// 导航项数据 - 使用SVG图片路径
const navItems = [
  {
    id: 'concert',
    title: '演唱会',
    icon: `${iconBasePath}演唱会.svg`,
    fallbackText: '演',
  },
  {
    id: 'theater',
    title: '话剧歌剧',
    icon: `${iconBasePath}话剧歌剧.svg`,
    fallbackText: '话',
  },
  {
    id: 'sports',
    title: '体育',
    icon: `${iconBasePath}体育.svg`,
    fallbackText: '体',
  },
  {
    id: 'kids',
    title: '儿童亲子',
    icon: `${iconBasePath}儿童亲子.svg`,
    fallbackText: '儿',
  },
  {
    id: 'exhibition',
    title: '展览休闲',
    icon: `${iconBasePath}展览休闲.svg`,
    fallbackText: '展',
  },
  {
    id: 'music',
    title: '音乐会',
    icon: `${iconBasePath}音乐会.svg`,
    fallbackText: '音',
  },
  {
    id: 'quyi',
    title: '曲苑杂坛',
    icon: `${iconBasePath}曲苑杂坛.svg`,
    fallbackText: '曲',
  },
  {
    id: 'dance',
    title: '舞蹈芭蕾',
    icon: `${iconBasePath}舞蹈芭蕾.svg`,
    fallbackText: '舞',
  },
  {
    id: 'anime',
    title: '二次元',
    icon: `${iconBasePath}二次元.svg`,
    fallbackText: '二',
  },
  {
    id: 'travel',
    title: '旅游展览',
    icon: `${iconBasePath}旅游展览.svg`,
    fallbackText: '旅',
  },
]

// 处理导航项点击
const handleItemClick = (categoryId) => {
  activeCategory.value = categoryId
}

// 监听路由变化
watch(
  () => route.path,
  (newPath) => {
    if (newPath.includes('/category/')) {
      const pathParts = newPath.split('/')
      const category = pathParts[pathParts.length - 1]
      activeCategory.value = category
    }
  },
  { immediate: true },
)
</script>

<!-- 样式部分保持不变 -->

<style scoped>
/* 保持原有的样式不变 */
.navigation-bar {
  background-color: #ffffff;
  padding: 10px 0;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  margin-bottom: 30px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.nav-category-grid {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 12px;
  justify-content: space-between;
  align-items: center;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .nav-category-grid {
    gap: 10px;
  }
}

@media (max-width: 992px) {
  .nav-category-grid {
    grid-template-columns: repeat(5, 1fr);
    gap: 15px;
  }
}

@media (max-width: 768px) {
  .nav-container {
    padding: 0 15px;
  }

  .nav-category-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
}

@media (max-width: 576px) {
  .nav-category-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .navigation-bar {
    padding: 15px 0;
    border-radius: 6px;
  }
}
</style>
