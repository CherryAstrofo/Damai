<template>
  <div class="homepage">
    <Header />

    <main class="main-content">
      <div class="container">
        <ExpandableGallery :images="images" class="p-4" />
        <NavigationBar></NavigationBar>
        <!-- 使用封装的数据提供组件 -->
        <EventDataProvider />
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Header from '@/header/Header.vue'
import Footer from '@/footer/Footer.vue'
import EventDataProvider from './subcomponents/EventDataProvider.vue'
import NavigationBar from './ui/navigator/NavigationBar.vue'
import { ExpandableGallery } from '@/components/ui/expandable-gallery'
import { ref, onMounted } from 'vue'

import banner1 from '@/img/banners/banner1.jpg'
import banner2 from '@/img/banners/banner2.jpg'
import banner3 from '@/img/banners/banner3.jpg'
import banner4 from '@/img/banners/banner4.jpg'

const loading = ref(true)

const images = [banner1, banner2, banner3, banner4]

// 模拟页面加载
onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>

<style scoped>
.homepage {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 20px 0;
  background-color: #ffffff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .page-title {
    font-size: 1.8em;
  }

  .page-subtitle {
    font-size: 1em;
  }

  .container {
    padding: 0 15px;
  }

  .features {
    flex-direction: column;
  }

  .feature {
    min-width: 100%;
  }

  .additional-title {
    font-size: 1.5em;
  }
}
</style>
