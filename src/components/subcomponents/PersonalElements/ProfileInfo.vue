<!-- components/UserProfile.vue -->
<template>
  <div>
    <h2 class="title">个人信息</h2>

    <!-- 头像上传区域 -->
    <div class="form-item avatar-item">
      <label>头像</label>
      <div class="avatar-uploader">
        <div class="avatar-preview" @click="triggerUpload">
          <img
            v-if="avatarPreview || userInfo.image"
            :src="avatarPreview || userInfo.image"
            alt="头像"
            class="avatar-image"
          />
          <div v-else class="avatar-placeholder">
            <span>点击上传</span>
          </div>
        </div>
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="file-input"
          @change="onAvatarChange"
        />
        <div class="avatar-hint">支持 JPG、PNG 格式，大小不超过 2MB</div>
      </div>
    </div>

    <div class="form-item">
      <label>账号</label>
      <input :value="userInfo.account" disabled class="disabled-input" />
      <span class="field-hint">账号不可修改</span>
    </div>

    <div class="form-item">
      <label>邮箱</label>
      <input v-model="userInfo.email" type="email" placeholder="请输入邮箱" />
    </div>

    <div class="form-item">
      <label>昵称</label>
      <input v-model="userInfo.name" placeholder="请输入昵称" />
    </div>

    <div class="form-item">
      <label>性别</label>
      <select v-model="form.gender">
        <option v-for="option in GENDER_OPTIONS" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>

    <div class="form-item">
      <label>个性签名</label>
      <textarea v-model="form.signature" placeholder="请输入个性签名" rows="3" maxlength="100" />
    </div>

    <div class="form-item">
      <label>注册时间</label>
      <input :value="formatUserDate(userInfo.createTime)" disabled class="disabled-input" />
    </div>

    <div v-if="loading" class="loading-mask">
      <div class="loading-spinner"></div>
    </div>

    <div class="button-group">
      <button class="save-btn" @click="onSave" :disabled="loading">
        {{ loading ? '保存中...' : '保存修改' }}
      </button>
      <button class="reset-btn" @click="onReset" :disabled="loading">重置</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserInfo } from '@/api/userInfo'

// 使用组合式函数
const {
  userInfo,
  form,
  avatarPreview,
  loading,
  GENDER_OPTIONS,
  fetchUserInfo,
  handleAvatarChange,
  saveUserInfo,
  resetForm,
  formatUserDate,
} = useUserInfo()

// 文件输入引用
const fileInput = ref<HTMLInputElement | null>(null)

// 触发文件选择
const triggerUpload = () => {
  if (loading.value) return
  fileInput.value?.click()
}

// 处理头像变更
const onAvatarChange = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  try {
    await handleAvatarChange(file || null)
  } catch (error: any) {
    alert(error.message)
  } finally {
    // 清空文件输入
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
}

// 保存
const onSave = async () => {
  const result = await saveUserInfo()
  alert(result.message)
}

// 重置
const onReset = () => {
  resetForm()
  // 清空文件输入
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// 初始化
onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped>
.title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 24px;
  color: #333;
}

.form-item {
  margin-bottom: 20px;
}

.form-item label {
  display: block;
  margin-bottom: 8px;
  color: #666;
  font-size: 14px;
  font-weight: 500;
}

.form-item input,
.form-item select,
.form-item textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
  background-color: #fff;
}

.form-item input:focus,
.form-item select:focus,
.form-item textarea:focus {
  outline: none;
  border-color: #ff1268;
  box-shadow: 0 0 0 2px rgba(255, 18, 104, 0.1);
}

.disabled-input {
  background-color: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

.field-hint {
  font-size: 12px;
  color: #999;
  margin-left: 8px;
}

/* 头像上传样式 */
.avatar-item {
  display: flex;
  align-items: flex-start;
}

.avatar-item label {
  width: 80px;
  margin-bottom: 0;
  line-height: 100px;
}

.avatar-uploader {
  flex: 1;
}

.avatar-preview {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 2px dashed #ddd;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: all 0.3s;
  margin-bottom: 8px;
}

.avatar-preview:hover {
  border-color: #ff1268;
  opacity: 0.9;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  color: #999;
  font-size: 14px;
}

.file-input {
  display: none;
}

.avatar-hint {
  font-size: 12px;
  color: #999;
}

/* 加载遮罩 */
.loading-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #ff1268;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.button-group {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

.save-btn {
  background: #ff1268;
  color: #fff;
  padding: 12px 32px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.save-btn:hover:not(:disabled) {
  background: #e0105d;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 18, 104, 0.3);
}

.save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.reset-btn {
  background: #fff;
  color: #666;
  padding: 12px 32px;
  border: 1px solid #ddd;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.reset-btn:hover:not(:disabled) {
  background: #f5f5f5;
  border-color: #999;
}

.reset-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
