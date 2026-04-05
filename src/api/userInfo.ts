// api/userInfo.ts
import { ref, reactive } from 'vue'
import { formatDate, validateImageFile, createImagePreview } from '@/utils/format'

// ==================== 类型定义 ====================
export interface UserInfo {
  name: string
  account: string
  email: string
  image: string
  createTime: string
}

export interface ApiResponse<T = any> {
  code: number
  msg: string | null
  data: T | null
}

export interface UpdateUserInfoParams {
  name: string
  email: string
  gender: string
  signature: string
  avatar?: File
}

// 性别选项
export const GENDER_OPTIONS = [
  { label: '男', value: 'male' },
  { label: '女', value: 'female' },
] as const

// ==================== 模拟数据 ====================
const MOCK_USER_INFO: UserInfo = {
  name: '张三',
  account: 'zhangsan123',
  email: 'zhangsan@example.com',
  image: 'https://via.placeholder.com/100',
  createTime: '2024-01-01T10:00:00',
}

// 模拟延迟
const mockDelay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms))

// ==================== API 请求类 ====================
class UserInfoApi {
  /**
   * 获取用户信息
   */
  async getUserInfo(): Promise<ApiResponse<UserInfo>> {
    try {
      // TODO: 替换为真实的API调用
      // const response = await fetch('/api/user/info')
      // return await response.json()

      // 模拟API调用
      await mockDelay()
      return {
        code: 0,
        msg: null,
        data: { ...MOCK_USER_INFO },
      }
    } catch (error) {
      console.error('获取用户信息失败:', error)
      throw error
    }
  }

  /**
   * 更新用户信息
   */
  async updateUserInfo(params: UpdateUserInfoParams): Promise<ApiResponse<UserInfo>> {
    try {
      const formData = new FormData()
      formData.append('name', params.name)
      formData.append('email', params.email)
      formData.append('gender', params.gender)
      formData.append('signature', params.signature)

      if (params.avatar) {
        formData.append('avatar', params.avatar)
      }

      // TODO: 替换为真实的API调用
      // const response = await fetch('/api/user/info', {
      //   method: 'PUT',
      //   body: formData
      // })
      // return await response.json()

      // 模拟API调用
      await mockDelay(800)

      const updatedUserInfo: UserInfo = {
        ...MOCK_USER_INFO,
        name: params.name,
        email: params.email,
        image: params.avatar ? URL.createObjectURL(params.avatar) : MOCK_USER_INFO.image,
      }

      return {
        code: 0,
        msg: null,
        data: updatedUserInfo,
      }
    } catch (error) {
      console.error('更新用户信息失败:', error)
      throw error
    }
  }

  /**
   * 上传头像
   */
  async uploadAvatar(file: File): Promise<ApiResponse<{ imageUrl: string }>> {
    try {
      const formData = new FormData()
      formData.append('avatar', file)

      // TODO: 替换为真实的API调用
      // const response = await fetch('/api/user/avatar', {
      //   method: 'POST',
      //   body: formData
      // })
      // return await response.json()

      await mockDelay(600)

      return {
        code: 0,
        msg: null,
        data: {
          imageUrl: URL.createObjectURL(file),
        },
      }
    } catch (error) {
      console.error('上传头像失败:', error)
      throw error
    }
  }
}

// 导出API实例
export const userApi = new UserInfoApi()

// ==================== 用户信息组合式函数（业务逻辑）====================
export function useUserInfo() {
  // 用户信息状态
  const userInfo = reactive<UserInfo>({
    name: '',
    account: '',
    email: '',
    image: '',
    createTime: '',
  })

  // 表单状态
  const form = reactive({
    gender: 'male',
    signature: '',
  })

  // 头像上传状态
  const avatarFile = ref<File | null>(null)
  const avatarPreview = ref<string>('')
  const loading = ref<boolean>(false)

  /**
   * 获取用户信息
   */
  const fetchUserInfo = async () => {
    loading.value = true
    try {
      const response = await userApi.getUserInfo()
      if (response.code === 0 && response.data) {
        Object.assign(userInfo, response.data)
      }
    } catch (error) {
      console.error('获取用户信息失败:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 处理头像变更
   */
  const handleAvatarChange = async (file: File | null) => {
    if (!file) {
      avatarFile.value = null
      avatarPreview.value = ''
      return
    }

    const validation = validateImageFile(file)
    if (!validation.valid) {
      throw new Error(validation.message)
    }

    try {
      const preview = await createImagePreview(file)
      avatarFile.value = file
      avatarPreview.value = preview
    } catch (error) {
      console.error('创建头像预览失败:', error)
      throw error
    }
  }

  /**
   * 清空头像变更
   */
  const clearAvatarChange = () => {
    avatarFile.value = null
    avatarPreview.value = ''
  }

  /**
   * 保存用户信息
   */
  const saveUserInfo = async () => {
    loading.value = true
    try {
      const params: UpdateUserInfoParams = {
        name: userInfo.name,
        email: userInfo.email,
        gender: form.gender,
        signature: form.signature,
        avatar: avatarFile.value || undefined,
      }

      const response = await userApi.updateUserInfo(params)

      if (response.code === 0 && response.data) {
        Object.assign(userInfo, response.data)
        clearAvatarChange()
        return { success: true, message: '保存成功！' }
      } else {
        return { success: false, message: response.msg || '保存失败' }
      }
    } catch (error) {
      console.error('保存用户信息失败:', error)
      return { success: false, message: '保存失败，请重试' }
    } finally {
      loading.value = false
    }
  }

  /**
   * 重置表单
   */
  const resetForm = () => {
    form.gender = 'male'
    form.signature = ''
    clearAvatarChange()
    fetchUserInfo()
  }

  /**
   * 格式化日期（直接使用导入的工具函数）
   */
  const formatUserDate = (dateString: string) => {
    return formatDate(dateString)
  }

  return {
    // 状态
    userInfo,
    form,
    avatarFile,
    avatarPreview,
    loading,

    // 方法
    fetchUserInfo,
    handleAvatarChange,
    saveUserInfo,
    resetForm,
    clearAvatarChange,
    formatUserDate,

    // 常量
    GENDER_OPTIONS,
  }
}

// 默认导出所有内容
export default {
  userApi,
  useUserInfo,
  GENDER_OPTIONS,
}
