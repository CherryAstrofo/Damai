<template>
  <div class="section">
    <div class="label">票档</div>

    <div class="options">
      <button
        v-for="price in prices"
        :key="price"
        :class="['option', modelValue === price && 'active']"
        @click="$emit('update:modelValue', price)"
      >
        {{ price }} 元
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  prices: Array,
  modelValue: Number,
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.section {
  margin: 30px 0;
}

.label {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.label::before {
  content: '';
  width: 4px;
  height: 16px;
  background: #ff1268;
  border-radius: 2px;
}

.options {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.option {
  padding: 12px 20px;
  border: 2px solid #e8e8e8;
  border-radius: 25px; /* 添加圆角边框 */
  background: #fff;
  color: #666;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 100px;
  text-align: center;
}

.option:hover {
  border-color: #ff1268;
  color: #ff1268;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(255, 77, 79, 0.1);
}

.option.active {
  border-color: #ff1268;
  background: #ff1268;
  color: #fff;
  box-shadow: 0 4px 12px rgba(255, 77, 79, 0.2);
}

@media (max-width: 768px) {
  .option {
    padding: 10px 16px;
    font-size: 14px;
    min-width: 80px;
  }
}
</style>
