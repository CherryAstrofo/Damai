<template>
  <div class="logo" @click="handleClick">
    <!-- 第一行：图标和主标题 -->
    <div class="logo-row logo-top">
      <img :src="damaiIcon" alt="大麦" class="logo-icon" />
      <span class="logo-text">大麦</span>
    </div>

    <!-- 第二行：副标题 -->
    <div class="logo-row logo-bottom">
      <span class="logo-sub">买票上大麦</span>
    </div>
  </div>
</template>

<script setup>
import { defineEmits } from 'vue'
import damaiIcon from '@/img/icons/大麦网.svg'

const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>

<style scoped>
.logo {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  margin-right: 3rem;
  color: #ff1268;
}

.logo-row {
  display: flex;
  align-items: center;
}

.logo-top {
  gap: 8px;
  margin-bottom: 2px;
}

.logo-bottom {
  justify-content: center;
}

.logo-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1;
}

.logo-sub {
  font-size: 12px;
  font-weight: 400;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .logo {
    margin-right: 2rem;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
  }

  .logo-text {
    font-size: 1.3rem;
  }
}

@media (max-width: 480px) {
  .logo {
    margin-right: 1.5rem;
  }

  .logo-icon {
    width: 28px;
    height: 28px;
  }

  .logo-text {
    font-size: 1.1rem;
  }

  .logo-sub {
    font-size: 11px;
  }
}

@media (max-width: 360px) {
  .logo {
    margin-right: 1rem;
  }

  .logo-icon {
    width: 24px;
    height: 24px;
  }

  .logo-text {
    font-size: 1rem;
  }

  .logo-sub {
    font-size: 10px;
  }
}
</style>
