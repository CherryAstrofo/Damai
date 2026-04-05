<template>
  <div class="login-page-wrapper">
    <div class="login-page">
      <!-- 左侧横幅图片 -->
      <BannerContainer />

      <!-- 右侧登录容器 -->
      <div class="login-container">
        <!-- 登录头部 -->
        <LoginHeader :active-tab="activeTab" @tab-change="handleTabChange" />

        <!-- 登录表单内容 -->
        <div class="login-content">
          <!-- 密码登录 -->
          <PasswordLogin
            v-if="activeTab === 'password'"
            v-model:username="passwordForm.username"
            v-model:password="passwordForm.password"
            @login="handlePasswordLogin"
            @forgot-password="handleForgotPassword"
            @register="handleRegister"
          />

          <!-- 短信登录 -->
          <SmsLogin
            v-if="activeTab === 'sms'"
            v-model:areaCode="smsForm.areaCode"
            v-model:phone="smsForm.phone"
            v-model:captcha="smsForm.captcha"
            :countdown="countdown"
            @login="handleSmsLogin"
            @get-captcha="getCaptcha"
          />

          <!-- 扫码登录 -->
          <QrcodeLogin v-if="activeTab === 'qrcode'" />
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import BannerContainer from './subcomponents/LoginElements/BannerContainer.vue'
import LoginHeader from './subcomponents/LoginElements/LoginHeader.vue'
import PasswordLogin from './subcomponents/LoginElements/PasswordLogin.vue'
import QrcodeLogin from './subcomponents/LoginElements/QrcodeLogin.vue'
import SmsLogin from './subcomponents/LoginElements/SmsLogin.vue'
import Footer from '@/footer/Footer.vue'

const activeTab = ref('password')

// 密码登录表单
const passwordForm = ref({
  username: '',
  password: '',
})

// 短信登录表单
const smsForm = ref({
  areaCode: '+86',
  phone: '',
  captcha: '',
})

// 验证码倒计时
const countdown = ref(0)
let timer = null

const handleTabChange = (tab) => {
  activeTab.value = tab
}

const getCaptcha = () => {
  if (countdown.value > 0 || !smsForm.value.phone) {
    return
  }

  countdown.value = 60

  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

const handlePasswordLogin = () => {
  console.log('密码登录:', passwordForm.value)
  // 这里添加实际的登录逻辑
}

const handleSmsLogin = () => {
  console.log('短信登录:', smsForm.value)
  // 这里添加实际的登录逻辑
}

const handleForgotPassword = () => {
  console.log('忘记密码')
  // 跳转到忘记密码页面
}

const handleRegister = () => {
  console.log('注册')
  // 跳转到注册页面
}

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style scoped>
.login-page-wrapper {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
}

.login-page {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
}

.login-container {
  margin-top: 4rem;
  width: 400px;
  background: #ffffff;
  border-radius: 12px;
  padding: 40px 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.login-content {
  min-height: 300px;
}
</style>
