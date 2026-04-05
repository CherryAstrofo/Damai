<template>
  <div class="tab-content">
    <div class="form-group">
      <input
        v-model="formData.username"
        type="text"
        placeholder="请输入手机号或邮箱"
        class="form-input"
        @input="$emit('update:username', $event.target.value)"
      />
    </div>
    <div class="form-group">
      <input
        v-model="formData.password"
        type="password"
        placeholder="请输入登录密码"
        class="form-input"
        @input="$emit('update:password', $event.target.value)"
      />
    </div>
    <button class="login-btn" @click="handleLogin" :disabled="loading">
      {{ loading ? '登录中...' : '登录' }}
    </button>
    <div class="form-footer">
      <span class="forgot-password" @click="$emit('forgot-password')">忘记密码</span>
      <span class="separator">|</span>
      <span><RouterLink to="/register" class="register">免费注册</RouterLink></span>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, ref } from 'vue'
import { useRouter } from 'vue-router'
import { passwordLogin } from './password'

const props = defineProps({
  username: String,
  password: String,
})

const emit = defineEmits([
  'update:username',
  'update:password',
  'login',
  'forgot-password',
  'register',
])

const formData = reactive({
  username: props.username || '',
  password: props.password || '',
})

const loading = ref(false)
const router = useRouter()

// 监听props变化更新本地数据
watch(
  () => props.username,
  (val) => {
    formData.username = val
  },
)

watch(
  () => props.password,
  (val) => {
    formData.password = val
  },
)

// 监听本地数据变化触发更新事件
watch(
  () => formData.username,
  (val) => {
    emit('update:username', val)
  },
)

watch(
  () => formData.password,
  (val) => {
    emit('update:password', val)
  },
)

// 登录函数
const handleLogin = async () => {
  try {
    loading.value = true

    // 直接调用封装好的API
    const result = await passwordLogin(formData.username, formData.password)

    console.log('登录成功:', result)

    // 触发父组件的登录成功事件
    emit('login', {
      success: true,
      data: result.data,
      isAdmin: result.isAdmin || false,
    })

    // 根据是否管理员跳转到不同页面
    if (result.isAdmin) {
      // 管理员跳转到后台管理页面
      router.push({ name: 'Admin' })
      console.log('管理员登录，跳转到后台管理')
    } else {
      // 普通用户跳转到首页
      router.push({ name: 'Home' })
      console.log('普通用户登录，跳转到首页')
    }
  } catch (error) {
    console.error('登录失败:', error)

    // 显示错误信息
    alert(error.message)

    // 触发登录失败事件
    emit('login', {
      success: false,
      message: error.message,
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* 样式保持不变 */
.tab-content {
  min-height: 300px;
  position: relative;
}

.admin-hint {
  background: #f0f9ff;
  border: 1px solid #bae6fd;
  border-radius: 6px;
  padding: 8px 12px;
  margin-bottom: 15px;
  font-size: 12px;
  color: #0369a1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.admin-account {
  background: #e0f2fe;
  padding: 2px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.admin-account:hover {
  background: #bae6fd;
  color: #075985;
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

.form-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 20px;
  color: #666;
  font-size: 14px;
}

.forgot-password,
.register {
  color: #666;
  cursor: pointer;
  transition: color 0.3s ease;
  text-decoration: none;
}

.forgot-password:hover,
.register:hover {
  color: #ff1268;
}

.separator {
  color: #ddd;
}
</style>
