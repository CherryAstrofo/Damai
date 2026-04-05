<template>
  <div class="event-info">
    <div class="poster-container">
      <img :src="event.poster" class="poster" alt="Event Poster" />
    </div>

    <div class="info">
      <h1 class="title">{{ event.title }}</h1>

      <div class="info-row">
        <span class="info-icon"
          ><el-icon><Timer /></el-icon
        ></span>
        <span>时间：{{ event.time }}</span>
      </div>

      <div class="info-row">
        <span class="info-icon"
          ><el-icon><MapLocation /></el-icon
        ></span>
        <span>场馆：{{ event.venue }}</span>
        <button class="location-btn" @click="openLocation" title="查看位置">
          <span class="info-icon"
            ><el-icon><Place /></el-icon
          ></span>
        </button>
      </div>

      <!-- 二维码和按钮区域 -->
      <div class="action-section">
        <div class="qr-container">
          <div class="qr-text">手机扫码购买更便捷</div>
          <div class="qr-image">
            <!-- 这里留空给真实的二维码，使用props传入 -->
            <img v-if="event.qrCode" :src="event.qrCode" alt="购票二维码" class="qr-code" />
            <div v-else class="qr-placeholder">
              <div class="placeholder-text">二维码将在此处显示</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  event: Object,
})

const emit = defineEmits(['location-click', 'seat-selection'])

const handleSeatSelection = () => {
  emit('seat-selection')
}
</script>

<style scoped>
.event-info {
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  padding: 20px;
  background: #fff;
}

.poster-container {
  flex-shrink: 0;
}

.poster {
  width: 280px;
  height: 420px;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
  line-height: 1.4;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  color: #666;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-icon {
  width: 24px;
  text-align: center;
  font-size: 18px;
  color: #ff1268;
}

.location-btn {
  margin-left: auto;
  padding: 6px 6px;
  border-radius: 20px;
  background: #fff;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s ease;
}

.location-btn:hover {
  background: #e5a0b9;
}

.location-btn span {
  font-size: 16px;
}

/* 二维码和按钮区域 */
.action-section {
  margin-top: 30px;
  padding: 25px;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #e8e8e8;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.qr-container {
  text-align: center;
  margin-bottom: 20px;
}

.qr-text {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  font-weight: 500;
}

.qr-image {
  margin: 0 auto;
}

.qr-code {
  width: 160px;
  height: 160px;
  object-fit: contain;
  border-radius: 8px;
}

.qr-placeholder {
  width: 160px;
  height: 160px;
  margin: 0 auto;
  background-color: #f5f5f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed #ddd;
}

.placeholder-text {
  color: #999;
  font-size: 14px;
  text-align: center;
  padding: 10px;
}

/* 响应式设计 */
@media (max-width: 992px) {
  .event-info {
    flex-direction: column;
    gap: 20px;
  }

  .poster {
    width: 100%;
    height: auto;
    max-height: 400px;
  }

  .action-section {
    padding: 20px;
  }
}

@media (max-width: 768px) {
  .event-info {
    padding: 15px;
  }

  .title {
    font-size: 20px;
  }

  .info-row {
    font-size: 14px;
  }

  .seat-selection-btn {
    padding: 15px;
    font-size: 16px;
  }
}
</style>
