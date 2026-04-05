<template>
  <div class="tab-content">
    <div class="form-group">
      <div class="phone-input-group">
        <select
          v-model="formData.areaCode"
          class="area-code-select"
          @change="$emit('update:areaCode', $event.target.value)"
        >
          <option value="+86">+86</option>
          <option value="+852">+852</option>
          <option value="+853">+853</option>
          <option value="+886">+886</option>
        </select>
        <input
          v-model="formData.phone"
          type="text"
          placeholder="请输入手机号"
          class="form-input phone-input"
          @input="$emit('update:phone', $event.target.value)"
        />
      </div>
    </div>
    <div class="form-group">
      <div class="captcha-input-group">
        <input
          v-model="formData.captcha"
          type="text"
          placeholder="请输入验证码"
          class="form-input captcha-input"
          @input="$emit('update:captcha', $event.target.value)"
        />
        <button
          class="get-captcha-btn"
          :disabled="isCountingDown || loading"
          @click="handleSendCaptcha"
        >
          {{ countdownText }}
        </button>
      </div>
    </div>
    <button class="login-btn" @click="handleSmsLogin" :disabled="loading">
      {{ loading ? '登录中...' : '登录' }}
    </button>
  </div>
</template>

<script setup>
import { reactive, computed, watch, ref } from 'vue'
import { useRouter } from 'vue-router'
import { smsLogin, sendSmsCode } from './sms'

const router = useRouter()
const loading = ref(false)

const props = defineProps({
  areaCode: {
    type: String,
    default: '+86',
  },
  phone: String,
  captcha: String,
  countdown: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits([
  'update:areaCode',
  'update:phone',
  'update:captcha',
  'get-captcha',
  'login',
  'start-countdown', // 新增事件，用于触发倒计时
])

const formData = reactive({
  areaCode: props.areaCode,
  phone: props.phone || '',
  captcha: props.captcha || '',
})

const isCountingDown = computed(() => props.countdown > 0)
const countdownText = computed(() => {
  if (isCountingDown.value) {
    return `${props.countdown}秒后重试`
  }
  return '获取验证码'
})

// 发送验证码
const handleSendCaptcha = async () => {
  // 验证手机号格式
  if (!formData.phone.trim()) {
    alert('请输入手机号')
    return
  }

  if (!/^1[3-9]\d{9}$/.test(formData.phone.trim())) {
    alert('请输入正确的手机号格式')
    return
  }

  if (isCountingDown.value) {
    return // 正在倒计时中，不重复发送
  }

  try {
    loading.value = true
    console.log('发送验证码到:', formData.phone, '区号:', formData.areaCode)

    // 调用发送验证码API
    const result = await sendSmsCode(formData.phone, formData.areaCode)
    console.log('验证码发送成功:', result)

    // 触发倒计时开始
    emit('start-countdown')

    // 触发父组件的 get-captcha 事件
    emit('get-captcha')

    alert('验证码发送成功，请注意查收')
  } catch (error) {
    console.error('发送验证码失败:', error)
    alert(error.message || '验证码发送失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

// 验证码登录
const handleSmsLogin = async () => {
  // 表单验证
  if (!formData.phone.trim()) {
    alert('请输入手机号')
    return
  }

  if (!formData.captcha.trim()) {
    alert('请输入验证码')
    return
  }

  if (!/^1[3-9]\d{9}$/.test(formData.phone.trim())) {
    alert('请输入正确的手机号格式')
    return
  }

  if (formData.captcha.length < 4) {
    alert('请输入完整的验证码')
    return
  }

  try {
    loading.value = true

    // 调用验证码登录API
    const result = await smsLogin(formData.phone, formData.captcha, formData.areaCode)
    console.log('登录成功:', result.data)

    // 触发父组件的登录成功事件
    emit('login', {
      success: true,
      data: result.data,
    })

    // 跳转到首页
    router.push({ name: 'Home' })
  } catch (error) {
    console.error('登录失败:', error)

    // 触发登录失败事件
    emit('login', {
      success: false,
      message: error.message,
    })

    alert(error.message || '登录失败，请检查验证码')
  } finally {
    loading.value = false
  }
}

// 监听props变化更新本地数据
watch(
  () => props.areaCode,
  (val) => {
    formData.areaCode = val
  },
)

watch(
  () => props.phone,
  (val) => {
    formData.phone = val
  },
)

watch(
  () => props.captcha,
  (val) => {
    formData.captcha = val
  },
)

// 监听本地数据变化触发更新事件
watch(
  () => formData.areaCode,
  (val) => {
    emit('update:areaCode', val)
  },
)

watch(
  () => formData.phone,
  (val) => {
    emit('update:phone', val)
  },
)

watch(
  () => formData.captcha,
  (val) => {
    emit('update:captcha', val)
  },
)
</script>

<style scoped>
.tab-content {
  min-height: 300px;
}

.form-group {
  margin-bottom: 20px;
}

.form-input {
  width: 100%;
  padding: 14px;
  background: #f8f8f8;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  color: #333;
  font-size: 14px;
  outline: none;
  transition: all 0.3s ease;
}

.form-input::placeholder {
  color: #999;
}

.form-input:focus {
  border-color: #ff1268;
  background: #fff;
  box-shadow: 0 0 0 2px rgba(255, 18, 104, 0.1);
}

.phone-input-group {
  display: flex;
  gap: 10px;
}

.area-code-select {
  width: 100px;
  padding: 14px;
  background: #f8f8f8;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  color: #333;
  font-size: 14px;
  outline: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.area-code-select:focus {
  border-color: #ff1268;
  background: #fff;
}

.area-code-select option {
  background: #fff;
  color: #333;
}

.phone-input {
  flex: 1;
}

.captcha-input-group {
  display: flex;
  gap: 10px;
}

.captcha-input {
  flex: 1;
}

.get-captcha-btn {
  width: 120px;
  padding: 14px;
  background: #ff1268;
  border: none;
  border-radius: 6px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.get-captcha-btn:hover:not(:disabled) {
  background: #ff2b7c;
}

.get-captcha-btn:disabled {
  background: #e0e0e0;
  color: #999;
  cursor: not-allowed;
}

.login-btn {
  width: 100%;
  padding: 14px;
  background: #ff1268;
  border: none;
  border-radius: 6px;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s ease;
  margin-top: 10px;
}

.login-btn:hover:not(:disabled) {
  background: #ff2b7c;
}

.login-btn:disabled {
  background: #cccccc;
  cursor: not-allowed;
}
</style>
