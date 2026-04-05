import { ref } from 'vue'
import { registerApi } from '@/api/user'
import type { LoginParams } from '@/types/userType'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

export const useRegister = () => {
  const router = useRouter()
  const loading = ref(false)
  const error = ref('')

  // 注册函数
  const register = async (formData: any) => {
    loading.value = true
    error.value = ''

    try {
      // 参数验证
      if (!formData.phone.trim()) {
        throw new Error('请输入手机号码')
      }
      if (!formData.password.trim()) {
        throw new Error('请输入密码')
      }
      if (formData.password !== formData.confirmPassword) {
        throw new Error('两次输入的密码不一致')
      }
      if (!formData.sliderValid) {
        throw new Error('请完成滑动验证')
      }
      if (!formData.agreement) {
        throw new Error('请阅读并同意相关协议')
      }

      // 手机号格式验证
      const isPhoneFormat = /^1[3-9]\d{9}$/.test(formData.phone)
      if (!isPhoneFormat) {
        throw new Error('请输入正确的手机号格式')
      }

      // 构建注册参数
      const registerParams: LoginParams = {
        name: formData.nickname || '用户', // 可以添加昵称输入框
        account: formData.phone,
        password: formData.password,
        email: formData.email || '', // 可以添加邮箱输入框
        gender: formData.gender || 0, // 可以添加性别选择
        image:
          formData.avatar ||
          'https://damai2802.oss-cn-hangzhou.aliyuncs.com/images/default-avatar.png',
        code: formData.smsCode || '', // 如果有短信验证码
        type: 1, // 1表示注册
      }

      console.log('注册参数:', registerParams)

      // 调用注册API
      const res = await registerApi(registerParams)

      console.log('注册响应:', res)

      if (res.code === 200 && res.data) {
        // 注册成功
        ElMessage.success('注册成功！')

        // 可以跳转到首页或登录页
        setTimeout(() => {
          router.push('/')
        }, 1500)

        return {
          success: true,
          token: res.data.access_token,
          message: res.data.msg || '注册成功',
        }
      } else {
        throw new Error(res.msg || '注册失败，请稍后重试')
      }
    } catch (err: any) {
      error.value = err.message
      ElMessage.error(err.message)
      return {
        success: false,
        message: err.message,
      }
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    register,
  }
}
