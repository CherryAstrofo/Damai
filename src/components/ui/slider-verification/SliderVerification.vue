<template>
  <div class="slider-container">
    <div class="slider">
      <div
        class="slider-btn"
        :style="{ left: sliderPosition + 'px' }"
        @mousedown="startDrag"
        :class="{ dragging: dragging }"
      ></div>
      <div
        class="slider-background"
        :style="{
          width: sliderPosition + 'px',
          backgroundColor: isVerified ? '#4caf50' : '#f2f2f2',
        }"
      ></div>
      <span v-if="isVerified" class="verification-success">验证通过</span>
      <span v-else class="slider-text">请按住滑块，拖动到最右边</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const sliderPosition = ref(0) // 滑块的位置
const isVerified = ref(false) // 是否验证通过
const dragging = ref(false) // 是否正在拖动
const maxPosition = 264 // 最大滑动位置，滑块滑到最右侧时的位置

// 开始拖动
const startDrag = (e) => {
  // 如果已验证通过，不允许拖动
  if (isVerified.value) return

  dragging.value = true
  const startX = e.clientX
  const startPosition = sliderPosition.value

  // 禁用文本选择
  document.body.style.userSelect = 'none'

  // 监听鼠标移动
  const onMouseMove = (moveEvent) => {
    if (dragging.value) {
      const deltaX = moveEvent.clientX - startX
      // 限制滑块的最大位置为 maxPosition，最小位置为 0
      sliderPosition.value = Math.min(Math.max(startPosition + deltaX, 0), maxPosition)
    }
  }

  // 鼠标松开时结束拖动
  const onMouseUp = () => {
    // 如果滑块滑动到最右侧，验证通过
    if (sliderPosition.value >= maxPosition) {
      isVerified.value = true
    } else {
      resetSlider() // 如果没有滑到最右侧，回弹到原位置
    }
    dragging.value = false
    document.body.style.userSelect = 'auto' // 恢复文本选择
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
  }

  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

// 重置滑块回到初始位置
const resetSlider = () => {
  sliderPosition.value = 0
}
</script>

<style scoped>
.slider-container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.slider {
  position: relative;
  width: 300px;
  height: 36px;
  background: #f2f2f2;
  border: 1px solid #dcdcdc;
  display: flex;
  align-items: center;
  color: #999;
  border-radius: 10px;
  box-sizing: border-box;
  overflow: hidden;
}

.slider-btn {
  position: absolute;
  top: 0;
  width: 34.5px; /* 滑块正方形 */
  height: 34.5px;
  background-color: #fff;
  border: 1px solid #dcdcdc;
  border-radius: 10px;
  cursor: move; /* 鼠标悬停时显示移动指针 */
  transition: 0.3s ease;
  z-index: 200;
}

.dragging {
  background-color: #ddd;
}

.slider-background {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: #f2f2f2;
  transition: width 0.3s ease;
  border-radius: 10px;
}

.slider-text {
  margin-left: 55px;
  font-size: 14px;
  color: #999;
  z-index: 100;
}

.verification-success {
  color: white;
  background-color: #4caf50;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 14px;
  border-radius: 10px;
  z-index: 100;
  position: absolute;
}
</style>
