<template>
  <div class="event-info-panel">
    <EventBasicInfo
      :event="event"
      @location-click="handleLocationClick"
      @seat-selection="handleSeatSelection"
    />

    <!-- 场次选择 -->
    <SessionSelector :sessions="sessions" v-model="innerSession" />

    <!-- 票档选择 -->
    <PriceSelector :prices="prices" v-model="innerPrice" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import EventBasicInfo from './EventBasicInfo.vue'
import SessionSelector from './SessionSelector.vue'
import PriceSelector from './PriceSelector.vue'

const props = defineProps({
  event: Object,
  sessions: Array,
  prices: Array,
  session: Object,
  price: Number,
})

const emit = defineEmits(['update:session', 'update:price', 'location-click', 'seat-selection'])

const innerSession = computed({
  get: () => props.session,
  set: (val) => emit('update:session', val),
})

const innerPrice = computed({
  get: () => props.price,
  set: (val) => emit('update:price', val),
})

const handleLocationClick = (venue) => {
  emit('location-click', venue)
}

const handleSeatSelection = () => {
  emit('seat-selection')
}
</script>

<style scoped>
.event-info-panel {
  flex: 1;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}
</style>
