<template>
  <div class="personal-page">
    <Header></Header>
    <div class="container">
      <div class="layout">
        <!-- 左侧导航 -->
        <SideNav v-model="activeTab" />

        <!-- 右侧内容 -->
        <div class="content">
          <component :is="currentComponent" />
        </div>
      </div>
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Header from '@/header/Header.vue'
import Footer from '@/footer/Footer.vue'

import ProfileInfo from './subcomponents/PersonalElements/ProfileInfo.vue'
import AccountSettings from './subcomponents/PersonalElements/AccountSettings.vue'
import OrderManagement from './subcomponents/PersonalElements/OrderManagement.vue'
import Logout from './subcomponents/PersonalElements/Logout.vue'
import SideNav from './subcomponents/PersonalElements/SideNav.vue'

type TabKey = 'profile' | 'account' | 'orders' | 'logout'

const activeTab = ref<TabKey>('profile')

const componentMap: Record<TabKey, any> = {
  profile: ProfileInfo,
  account: AccountSettings,
  orders: OrderManagement,
  logout: Logout,
}

const currentComponent = computed(() => componentMap[activeTab.value])
</script>

<style scoped>
*,
*::before,
*::after {
  box-sizing: border-box;
}

.personal-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout {
  display: flex;
  gap: 20px;
  flex: 1;
  width: 100%;
  justify-content: center;
}

.container {
  margin-top: 3rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  flex-direction: column;
  margin-left: auto;
  margin-right: auto;
}

/* 左侧导航栏 */
.side-nav {
  width: 220px;
  background: #fff;
  border-radius: 6px;
  padding: 12px 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 右侧内容 */
.content {
  flex: 1;
  background: #fff;
  border-radius: 6px;
  padding: 24px;
  min-height: 500px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 100%;
}

@media (max-width: 768px) {
  .layout {
    flex-direction: column;
  }

  .side-nav {
    width: 100%;
    margin-bottom: 20px;
  }

  .content {
    width: 100%;
  }
}
</style>
