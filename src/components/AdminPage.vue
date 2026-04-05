<template>
  <div class="admin-page">
    <!-- 左侧 -->
    <AdminSidebar v-model="activeMenu" />

    <!-- 右侧 -->
    <div class="admin-content">
      <component :is="currentComponent" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

import AdminSidebar from './subcomponents/AdminElements/AdminSidebar.vue'
import UserManage from './subcomponents/AdminElements/user/UserManage.vue'
import EventManage from './subcomponents/AdminElements/event/EventManage.vue'
import OrderManage from './subcomponents/AdminElements/order/OrderManage.vue'

const activeMenu = ref('user')

const componentMap = {
  user: UserManage,
  event: EventManage,
  order: OrderManage,
}

const currentComponent = computed(() => componentMap[activeMenu.value])
</script>

<style scoped>
.admin-page {
  display: flex;
  height: 100vh;
  background: #f5f6f7;
}

.admin-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>
