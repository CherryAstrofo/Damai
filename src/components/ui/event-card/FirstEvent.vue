<template>
  <div class="first-event">
    <div class="first-event-image">
      <img :src="event.image" :alt="event.name" />
      <div class="first-event-overlay">
        <h4 class="overlay-title">{{ event.name }}</h4>
        <p class="overlay-location">{{ event.location }}</p>
        <p class="overlay-time">{{ event.time }}</p>
      </div>
    </div>
    <div class="first-event-info">
      <h4 class="event-name">{{ event.name }}</h4>
      <p class="event-location">{{ event.location }}</p>
      <p class="event-time">{{ event.time }}</p>
      <p class="event-price">¥{{ event.price }}<span>起</span></p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  event: {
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
})
</script>

<style scoped>
.first-event {
  flex: 1;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.first-event-image {
  position: relative;
  width: 100%;
  height: 280px;
}

.first-event-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.first-event-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: white;
  padding: 20px 15px 15px;
}

.overlay-title {
  font-size: 1.2em;
  margin: 0 0 5px 0;
  font-weight: bold;
}

.overlay-location,
.overlay-time {
  margin: 3px 0;
  font-size: 0.9em;
  opacity: 0.9;
}

.first-event-info {
  padding: 15px;
}

.event-name {
  font-size: 1.1em;
  margin: 0 0 8px 0;
  color: #333;
  font-weight: bold;
}

.event-location,
.event-time {
  margin: 4px 0;
  color: #666;
  font-size: 0.9em;
}

.event-price {
  color: #e60012;
  font-size: 1.3em;
  font-weight: bold;
  margin: 10px 0 0 0;
}

.event-price span {
  font-size: 0.8em;
  font-weight: normal;
  color: #999;
  margin-left: 3px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .first-event-image {
    height: 220px;
  }
}
</style>
