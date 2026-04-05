<template>
  <div class="event-data-provider">
    <!-- 演唱会EventCard -->
    <EventCard
      title="演唱会"
      category="concert"
      :firstEvent="concertFirstEvent"
      :secondaryEvents="concertSecondaryEvents"
    />

    <!-- 可以添加更多EventCard -->
    <div class="section-spacing"></div>

    <!-- 音乐剧EventCard -->
    <EventCard
      title="音乐剧"
      category="music"
      :firstEvent="musicalFirstEvent"
      :secondaryEvents="musicalSecondaryEvents"
    />

    <!-- 其他类别可以继续添加 -->
    <div class="section-spacing"></div>

    <!-- 话剧EventCard示例 -->
    <EventCard
      title="话剧"
      category="drama"
      :firstEvent="dramaFirstEvent"
      :secondaryEvents="dramaSecondaryEvents"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { EventCard } from '@/components/ui/event-card'

// 演唱会数据
const concertFirstEvent = ref({
  name: '刘若英 [飞行日2025-2026] 演唱会·北京站',
  location: '国家体育馆',
  time: '2025.12.31 周三 19:30',
  price: 499,
  image:
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
})

const concertSecondaryEvents = ref([
  {
    name: '2026田震 [玩儿个痛快] 演唱会·北京站',
    location: '国家体育馆',
    time: '2025.12.31 周三 19:30',
    price: 480,
    image:
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'AK刘彰《致命爱人》巡演·北京站',
    location: '本土王牌 LIVE',
    time: '2026.01.10 周六 19:00',
    price: 298,
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '来自Jeff 2025尾牙派对一声清专场',
    location: '北京LIVERSE首宇宙艺术中心',
    time: '2025.12.27 周六 19:00',
    price: 388,
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '罗吉 [EXIT] 2025第二轮巡演·北京站',
    location: '星光之客厅',
    time: '2026.01.03 周六 20:00',
    price: 258,
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'HIGH5 [HiFi ON (信号满格)] 全国...',
    location: '星光10号馆',
    time: '2025.12.21 周日 19:00',
    price: 280,
    image:
      'https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '木马Muma为你摘下星星的夜晚 跨年转...',
    location: '1919LiveHouse',
    time: '2025.12.31 周三 20:00',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
])

// 音乐剧数据
const musicalFirstEvent = ref({
  name: '法语原版音乐剧《巴黎圣母院》',
  location: '北京天桥艺术中心',
  time: '2026.03.15 周六 19:30',
  price: 680,
  image:
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
})

const musicalSecondaryEvents = ref([
  {
    name: '中文版音乐剧《猫》',
    location: '上海文化广场',
    time: '2026.02.20 周五 19:15',
    price: 380,
    image:
      'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '百老汇音乐剧《歌剧魅影》',
    location: '广州大剧院',
    time: '2026.04.10 周五 19:30',
    price: 580,
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '原创音乐剧《赵氏孤儿》',
    location: '北京保利剧院',
    time: '2026.01.25 周日 19:00',
    price: 320,
    image:
      'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '韩版音乐剧《洗衣服》',
    location: '上海上音歌剧院',
    time: '2026.03.05 周四 19:30',
    price: 280,
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '音乐剧《近乎正常》中文版',
    location: '深圳滨海艺术中心',
    time: '2026.02.15 周日 14:30',
    price: 260,
    image:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '音乐剧《摇滚年代》',
    location: '成都城市音乐厅',
    time: '2026.04.05 周六 19:00',
    price: 350,
    image:
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
])

// 话剧数据
const dramaFirstEvent = ref({
  name: '经典话剧《雷雨》',
  location: '北京人民艺术剧院',
  time: '2026.05.10 周六 19:30',
  price: 320,
  image:
    'https://images.unsplash.com/photo-1543005471-5c3d6c67dcc4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
})

const dramaSecondaryEvents = ref([
  {
    name: '话剧《茶馆》',
    location: '首都剧场',
    time: '2026.05.15 周四 19:00',
    price: 280,
    image:
      'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '话剧《暗恋桃花源》',
    location: '上海大剧院',
    time: '2026.06.20 周五 19:30',
    price: 380,
    image:
      'https://images.unsplash.com/photo-1515168833906-d2a3b82b5d70?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '话剧《恋爱的犀牛》',
    location: '蜂巢剧场',
    time: '2026.04.25 周六 19:30',
    price: 220,
    image:
      'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '话剧《如梦之梦》',
    location: '保利剧院',
    time: '2026.07.10 周六 19:00',
    price: 580,
    image:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '话剧《四世同堂》',
    location: '国家大剧院',
    time: '2026.06.05 周日 14:30',
    price: 260,
    image:
      'https://images.unsplash.com/photo-1522199710521-72d69614c702?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
  {
    name: '话剧《你好，疯子！》',
    location: '上海话剧艺术中心',
    time: '2026.05.30 周五 19:30',
    price: 200,
    image:
      'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  },
])

// 模拟API获取数据（后续可以替换为真实的API调用）
const fetchEventData = async () => {
  // 这里可以添加实际的API调用逻辑
  // 例如：
  // const response = await fetch('/api/events/concerts')
  // const data = await response.json()
  // concertFirstEvent.value = data.firstEvent
  // concertSecondaryEvents.value = data.secondaryEvents

  console.log('数据已加载')
}

onMounted(() => {
  fetchEventData()
})

// 暴露方法供父组件调用（如果需要）
defineExpose({
  refreshData: fetchEventData,
})
</script>

<style scoped>
.event-data-provider {
  width: 100%;
}

.section-spacing {
  margin: 40px 0;
}
</style>
