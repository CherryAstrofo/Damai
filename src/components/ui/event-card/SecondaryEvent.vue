<template>
  <RouterLink :to="{ path: '/ticket', query: { eventId: event.id } }" class="secondary-event">
    <div class="secondary-event-image">
      <img :src="event.image" :alt="event.name" />
    </div>
    <div class="secondary-event-info">
      <h5 class="secondary-event-name">{{ event.name }}</h5>
      <p class="secondary-event-location">{{ event.location }}</p>
      <p class="secondary-event-time">{{ event.time }}</p>
      <p class="secondary-event-price">¥{{ event.price }}<span>起</span></p>
    </div>
  </RouterLink>
</template>

<script setup>
import { defineProps } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  event: {
    type: Object,
    required: true,
    default: () => ({
      name: '',
      location: '',
      time: '',
      price: 0,
      image: '',
      id: null, // 这里添加 ID 用于事件处理
    }),
  },
  index: {
    type: Number,
    default: 0,
  },
})
</script>

<style scoped>
.secondary-event {
  display: flex;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  cursor: pointer;
  background-color: white;
  text-decoration: none; /* 取消默认链接样式 */
}

.secondary-event:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.secondary-event-image {
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.secondary-event-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.secondary-event-info {
  flex: 1;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.secondary-event-name {
  font-size: 0.95em;
  margin: 0 0 5px 0;
  color: #333;
  font-weight: bold;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.secondary-event-location,
.secondary-event-time {
  margin: 2px 0;
  color: #666;
  font-size: 0.8em;
  line-height: 1.2;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.secondary-event-price {
  color: #e60012;
  font-size: 1.1em;
  font-weight: bold;
  margin: 5px 0 0 0;
}

.secondary-event-price span {
  font-size: 0.75em;
  font-weight: normal;
  color: #999;
  margin-left: 2px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .secondary-event-image {
    width: 100px;
    height: 100px;
  }

  .secondary-event-info {
    padding: 8px 10px;
  }
}
</style>
