<template>
  <div>
    <h2 class="title">账号设置</h2>

    <!-- 修改密码 -->
    <div class="form-item">
      <label for="password">修改密码</label>
      <input type="password" v-model="form.password" id="password" placeholder="请输入新密码" />
    </div>

    <div class="form-item">
      <label for="confirmPassword">确认密码</label>
      <input
        type="password"
        v-model="form.confirmPassword"
        id="confirmPassword"
        placeholder="请再次输入密码"
      />
    </div>

    <!-- 绑定手机号码 -->
    <div class="form-item">
      <label for="phone">绑定手机</label>
      <div class="phone-container">
        <input type="tel" v-model="form.phone" id="phone" placeholder="请输入手机号码" />
        <button @click="sendVerificationCode" class="verify-btn">发送验证码</button>
      </div>
    </div>

    <!-- 绑定邮箱 -->
    <div class="form-item">
      <label for="email">绑定邮箱</label>
      <input type="email" v-model="form.email" id="email" placeholder="请输入邮箱地址" />
    </div>

    <!-- 实名认证 -->
    <div class="form-item">
      <label>实名认证</label>
      <button @click="goToAuthentication" class="auth-btn">去认证</button>
    </div>

    <!-- 保存按钮 -->
    <button class="save-btn" @click="saveSettings">保存设置</button>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  password: '',
  confirmPassword: '',
  phone: '',
  email: '',
})

// 发送验证码
const sendVerificationCode = () => {
  alert('验证码已发送！')
}

// 跳转实名认证页面
const goToAuthentication = () => {
  alert('跳转到实名认证页面！')
}

// 保存设置
const saveSettings = () => {
  if (form.password !== form.confirmPassword) {
    alert('密码不一致！')
    return
  }
  // 模拟保存
  alert('设置已保存！')
}
</script>

<style scoped>
.title {
  font-size: 18px;
  margin-bottom: 20px;
}

.form-item {
  margin-bottom: 16px;
}

.form-item label {
  display: block;
  margin-bottom: 6px;
  color: #666;
}

.form-item input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.phone-container {
  display: flex;
  gap: 8px;
}

.verify-btn {
  background-color: #ff1268;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.auth-btn {
  background-color: #007bff;
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn {
  background: #ff1268;
  color: #fff;
  padding: 10px 20px;
  border-radius: 20px;
  margin-top: 20px;
}
</style>
