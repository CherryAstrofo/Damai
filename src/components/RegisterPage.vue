<template>
  <div class="register-wrapper">
    <div class="register-form">
      <!-- 手机号 -->
      <div class="form-item">
        <label><span class="required">*</span> 手机号码：</label>
        <div class="phone-input">
          <div class="country-code">
            中国大陆 <span style="margin-left: 5px">+86</span>
            <i class="arrow"></i>
          </div>
          <input
            type="text"
            placeholder="请输入手机号"
            v-model="formData.phone"
            @blur="validatePhone"
          />
        </div>
      </div>

      <!-- 昵称（可选） -->
      <div class="form-item">
        <label>昵称：</label>
        <input type="text" placeholder="请输入昵称" v-model="formData.nickname" />
      </div>

      <!-- 邮箱（可选） -->
      <div class="form-item">
        <label>邮箱：</label>
        <input type="email" placeholder="请输入邮箱" v-model="formData.email" />
      </div>

      <!-- 密码 -->
      <div class="form-item">
        <label><span class="required">*</span> 输入密码：</label>
        <input type="password" placeholder="输入密码" v-model="formData.password" />
      </div>

      <!-- 确认密码 -->
      <div class="form-item">
        <label><span class="required">*</span> 确认密码：</label>
        <input type="password" placeholder="再次输入密码" v-model="formData.confirmPassword" />
      </div>

      <!-- 短信验证码（如果有） -->
      <div class="form-item" v-if="showSmsCode">
        <label><span class="required">*</span> 验证码：</label>
        <div class="code-input">
          <input type="text" placeholder="请输入验证码" v-model="formData.smsCode" />
          <button
            class="send-code-btn"
            @click="sendSmsCode"
            :disabled="codeSending || codeCountdown > 0"
          >
            {{ codeCountdown > 0 ? `${codeCountdown}s后重发` : '获取验证码' }}
          </button>
        </div>
      </div>

      <!-- 滑动验证码 -->
      <div class="form-item">
        <label><span class="required">*</span> 滑动验证码：</label>
        <SliderVerification @success="handleSliderSuccess" />
      </div>

      <!-- 性别选择（可选） -->
      <div class="form-item">
        <label>性别：</label>
        <div class="gender-select">
          <label class="gender-option">
            <input type="radio" value="1" v-model="formData.gender" /> 男
          </label>
          <label class="gender-option">
            <input type="radio" value="2" v-model="formData.gender" /> 女
          </label>
          <label class="gender-option">
            <input type="radio" value="0" v-model="formData.gender" /> 保密
          </label>
        </div>
      </div>

      <!-- 协议 -->
      <div class="agreement">
        <input type="checkbox" v-model="formData.agreement" />
        <span>
          我已阅读接受
          <a href="#">《大麦会员服务协议》</a>
          <a href="#">《隐私权政策》</a>
          <a href="#">《订票服务条款》</a>
          并同意自动注册成为会员
        </span>
      </div>

      <!-- 按钮 -->
      <button class="submit-btn" @click="handleRegister" :disabled="loading">
        {{ loading ? '注册中...' : '同意并注册' }}
      </button>
    </div>
  </div>
  <Footer></Footer>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import Footer from '@/footer/Footer.vue'
import { SliderVerification } from '@/components/ui/slider-verification'
import { useRegister } from '@/components/useRegister'

// 表单数据
const formData = reactive({
  phone: '',
  nickname: '',
  email: '',
  password: '',
  confirmPassword: '',
  smsCode: '',
  gender: '0',
  sliderValid: false,
  agreement: false,
})

// 验证码相关
const codeSending = ref(false)
const codeCountdown = ref(0)
const showSmsCode = ref(true)

// 使用重命名避免冲突
const { loading, error, register: submitRegister } = useRegister()

// 手机号验证
const validatePhone = () => {
  const isPhoneFormat = /^1[3-9]\d{9}$/.test(formData.phone)
  if (formData.phone && !isPhoneFormat) {
    ElMessage.warning('请输入正确的手机号格式')
  }
}

// 发送短信验证码
const sendSmsCode = async () => {
  if (!formData.phone) {
    ElMessage.warning('请先输入手机号码')
    return
  }

  const isPhoneFormat = /^1[3-9]\d{9}$/.test(formData.phone)
  if (!isPhoneFormat) {
    ElMessage.warning('请输入正确的手机号格式')
    return
  }

  codeSending.value = true
  try {
    // 调用发送验证码API
    // await sendCodeApi(formData.phone)

    ElMessage.success('验证码已发送')

    // 开始倒计时
    codeCountdown.value = 60
    const timer = setInterval(() => {
      codeCountdown.value--
      if (codeCountdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  } catch (error) {
    ElMessage.error('验证码发送失败')
  } finally {
    codeSending.value = false
  }
}

// 滑动验证成功
const handleSliderSuccess = () => {
  formData.sliderValid = true
}

// 处理注册 - 使用重命名后的函数名
const handleRegister = async () => {
  const result = await submitRegister(formData)
  if (result.success) {
    // 注册成功后的处理
    console.log('注册成功:', result)
  }
}
</script>

<style scoped>
.register-wrapper {
  width: 100%;
  min-height: 60vh;
  background: #fff;
  display: flex;
  justify-content: center;
  padding: 80px 0 40px; /* 添加上下内边距 */
}

.register-form {
  width: 520px;
  font-size: 14px;
  color: #333;
}

.form-item {
  display: flex;
  align-items: center;
  margin-bottom: 22px;
}

.form-item label {
  width: 120px;
  text-align: right;
  margin-right: 10px;
  white-space: nowrap;
  flex-shrink: 0; /* 防止label被压缩 */
}

.required {
  color: #ff1268;
  margin-right: 4px;
}

.form-item input[type='text'],
.form-item input[type='password'],
.form-item input[type='email'] {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #dcdcdc;
  outline: none;
  box-sizing: border-box;
}

/* 手机号输入框的特殊样式 */
.form-item .phone-input {
  display: flex;
  width: 100%;
}

.form-item .phone-input input[type='text'] {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 10px;
}

.form-item input[type='password'],
.form-item input[type='email'] {
  border-radius: 10px;
}

.form-item input:focus {
  border-color: #ff1268;
}

.phone-input {
  display: flex;
  width: 100%;
}

.country-code {
  height: 36px;
  padding: 0 15px;
  border: 1px solid #dcdcdc;
  border-right: none;
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
  display: flex;
  align-items: center;
  cursor: pointer;
  background-color: #f5f5f5;
  white-space: nowrap;
}

.arrow {
  display: inline-block;
  margin-left: 15px;
  border: solid #999;
  border-width: 0 1px 1px 0;
  padding: 3px;
  transform: rotate(45deg);
}

.code-input {
  display: flex;
  width: 100%;
  gap: 10px;
}

.code-input input {
  flex: 1;
  border-radius: 10px;
  height: 36px;
  padding: 0 10px;
  border: 1px solid #dcdcdc;
  outline: none;
}

.code-input input:focus {
  border-color: #ff1268;
}

.send-code-btn {
  width: 100px;
  height: 36px;
  background: #f5f5f5;
  border: 1px solid #dcdcdc;
  border-radius: 10px;
  color: #666;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.3s;
}

.send-code-btn:hover:not(:disabled) {
  background: #e5e5e5;
  border-color: #999;
}

.send-code-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.gender-select {
  display: flex;
  gap: 20px;
  align-items: center;
}

.gender-option {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.gender-option input[type='radio'] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  margin: 0;
}

.agreement {
  display: flex;
  align-items: flex-start;
  margin-left: 130px;
  margin-bottom: 30px;
  font-size: 12px;
  color: #666;
  line-height: 1.5;
}

.agreement input[type='checkbox'] {
  margin-right: 8px;
  margin-top: 2px;
  width: 16px;
  height: 16px;
  cursor: pointer;
  flex-shrink: 0;
}

.agreement span {
  flex: 1;
}

.agreement a {
  color: #2a7fff;
  margin: 0 4px;
  text-decoration: none;
  white-space: nowrap;
}

.agreement a:hover {
  text-decoration: underline;
}

.submit-btn {
  width: 180px;
  height: 44px;
  background: linear-gradient(90deg, #ff4aae, #ff1268);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  margin-left: 130px;
  transition: opacity 0.3s;
}

.submit-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Footer 样式调整 */
:deep(.footer) {
  margin-top: 0;
}
</style>
