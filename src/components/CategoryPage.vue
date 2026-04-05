<template>
  <div class="category-page">
    <Header />

    <main class="main-content">
      <div class="container">
        <!-- 筛选栏 -->
        <CategoryFilter :currentCategory="categoryType" @filter-change="handleFilterChange" />

        <!-- 演出列表 -->
        <EventList
          :category="categoryType"
          :filters="currentFilters"
          @page-change="handlePageChange"
        />
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from '@/header/Header.vue'
import Footer from '@/footer/Footer.vue'
import CategoryFilter from './subcomponents/CategoryElements/CategoryFilter.vue'
import EventList from './subcomponents/CategoryElements/EventList.vue'

const route = useRoute()
const categoryType = computed(() => route.params.type)

// 当前筛选条件
const currentFilters = ref({
  city: '全国',
  category: '全部',
  time: '',
  sort: '推荐排序',
  page: 1,
})

// 根据路由参数显示不同的分类名称
const categoryName = computed(() => {
  const nameMap = {
    concert: '演唱会',
    theater: '话剧歌剧',
    sports: '体育',
    kids: '儿童亲子',
    exhibition: '展览休闲',
    music: '音乐会',
    quyi: '曲苑杂坛',
    dance: '舞蹈芭蕾',
    anime: '二次元',
    travel: '旅游展览',
  }
  return nameMap[categoryType]
})

// 处理筛选条件变化
const handleFilterChange = (filters) => {
  currentFilters.value = { ...currentFilters.value, ...filters }
  // 这里可以触发数据重新加载
}

// 处理翻页
const handlePageChange = (page) => {
  currentFilters.value.page = page
  // 这里可以触发数据重新加载
}
</script>

<style scoped>
.category-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 20px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
</style>
