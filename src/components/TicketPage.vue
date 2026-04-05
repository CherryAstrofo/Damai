<template>
  <div class="ticket-page">
    <Header></Header>
    <div class="container ticket-layout">
      <!-- 左侧：购票主区域 -->
      <EventInfoPanel
        :event="event"
        :sessions="sessions"
        :prices="prices"
        v-model:session="selectedSession"
        v-model:price="selectedPrice"
        @location-click="handleLocationClick"
        @seat-selection="handleSeatSelection"
      />

      <!-- 右侧：购票须知 -->
      <TicketNoticePanel />
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from '@/header/Header.vue'
import Footer from '@/footer/Footer.vue'
import EventInfoPanel from './subcomponents/TicketElements/EventInfoPanel.vue'
import TicketNoticePanel from './subcomponents/TicketElements/TicketNoticePanel.vue'

const event = {
  title: '【北京】花开四季～心路歌者乌兰图雅音乐演唱会专场',
  time: '2026-04-11 周六 19:30',
  venue: '北京展览馆剧场',
  poster: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab',
}

const sessions = [{ id: 1, label: '2026-04-11 周六 19:30' }]

const prices = [180, 280, 380, 580, 780, 980]

const selectedSession = ref(sessions[0])
const selectedPrice = ref(180)

const handleLocationClick = (venue) => {
  console.log('查看位置:', venue)
  // 这里可以添加额外的逻辑
}

const handleSeatSelection = () => {
  console.log('选座购票点击')
  alert('选座购票功能即将开放！')
  // 这里可以添加路由跳转或其他逻辑
}
</script>

<style scoped>
.ticket-layout {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
  display: flex;
  gap: 30px;
}

/* 响应式 */
@media (max-width: 992px) {
  .ticket-layout {
    flex-direction: column;
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .ticket-layout {
    padding: 0 15px;
    margin: 20px auto;
  }
}
</style>
