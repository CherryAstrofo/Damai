<template>
  <div class="dialog-mask">
    <div class="dialog">
      <h3>编辑演出</h3>
      <label for="event-name">演出名称</label>
      <input id="event-name" v-model="event.name" />

      <label for="event-date">演出日期</label>
      <input id="event-date" v-model="event.date" type="date" />

      <label for="event-location">地点</label>
      <input id="event-location" v-model="event.location" />

      <button @click="$emit('close')">关闭</button>
      <button @click="saveEvent">保存</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  event: Object,
})

const saveEvent = () => {
  console.log('保存演出:', event)
  // 提交到接口
  $emit('close') // 关闭弹窗
}
</script>

<style scoped>
.dialog-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
}

.dialog {
  background: #fff;
  padding: 20px;
  width: 300px;
  border-radius: 6px;
}

input {
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  border-radius: 4px;
  border: 1px solid #ccc;
}

button {
  margin-top: 10px;
}
</style>
