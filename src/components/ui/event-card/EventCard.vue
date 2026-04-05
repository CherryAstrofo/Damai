<template>
  <div class="event-card">
    <!-- 标题栏 -->
    <EventCardHeader :title="title" :category="category" :viewAllText="viewAllText" />

    <!-- 主要内容区域 -->
    <div class="events-container">
      <!-- 主要门票窗口 -->
      <FirstEvent :event="firstEvent" @click="handleFirstEventClick" />

      <!-- 次要门票窗口网格 -->
      <EventsGrid :events="secondaryEvents" @event-click="handleSecondaryEventClick" />
    </div>
  </div>
</template>

<script setup>
import EventCardHeader from './EventCardHeader.vue'
import FirstEvent from './FirstEvent.vue'
import EventsGrid from './EventsGrid.vue'
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  firstEvent: {
    type: Object,
    required: true,
    default: () => ({
      name: '',
      location: '',
      time: '',
      price: 0,
      image: '',
    }),
  },
  secondaryEvents: {
    type: Array,
    required: true,
    default: () => [],
  },
})

const emit = defineEmits(['first-event-click', 'secondary-event-click'])

const handleFirstEventClick = () => {
  emit('first-event-click', props.firstEvent)
}

const handleSecondaryEventClick = ({ event, index }) => {
  emit('secondary-event-click', { event, index })
}
</script>

<style scoped>
.event-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 20px;
  width: 100%;
  margin-bottom: 20px;
  transition: box-shadow 0.3s ease;
}

.event-card:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

/* 主要内容容器 */
.events-container {
  display: flex;
  gap: 20px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .event-card {
    padding: 15px;
  }

  .events-container {
    flex-direction: column;
    gap: 15px;
  }
}
</style>
