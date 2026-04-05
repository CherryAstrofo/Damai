<template>
  <div class="secondary-events">
    <SecondaryEvent
      v-for="(event, index) in events"
      :key="getEventKey(event, index)"
      :event="event"
      :index="index"
      @click="handleEventClick"
    />
  </div>
</template>

<script setup>
import SecondaryEvent from './SecondaryEvent.vue'
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  events: {
    type: Array,
    required: true,
    default: () => [],
  },
})

const emit = defineEmits(['event-click'])

const getEventKey = (event, index) => {
  return event.id ? event.id.toString() : `event-${index}`
}

const handleEventClick = ({ event, index }) => {
  emit('event-click', { event, index })
}
</script>

<style scoped>
.secondary-events {
  flex: 2;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 15px;
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .secondary-events {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .secondary-events {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .secondary-events {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}
</style>
