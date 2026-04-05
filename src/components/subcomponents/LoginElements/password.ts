import { loginApi } from '@/api/user'
import type { LoginParams, LoginResponse } from '@/types/userType'

/**
 * 密码登录接口
 * @param username 用户名（手机号或邮箱）
 * @param password 密码
 * @returns Promise<登录结果>
 */
export const passwordLogin = async (username: string, password: string) => {
  // 参数验证
  if (!username.trim()) {
    throw new Error('请输入账号（手机号或邮箱）')
  }

  if (!password.trim()) {
    throw new Error('请输入密码')
  }

  // 判断输入的是手机号还是邮箱
  const isEmailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)
  const isPhoneFormat = /^1[3-9]\d{9}$/.test(username)

  if (!isEmailFormat && !isPhoneFormat) {
    throw new Error('请输入正确的手机号或邮箱格式')
  }

  // 构建登录参数 - 使用API文档中的数据结构
  const loginParams: LoginParams = {
    account: username.trim(), // 账号
    password: password.trim(), // 密码
    email: isEmailFormat ? username.trim() : '', // 如果是邮箱则传递
    code: '', // 密码登录时验证码为空
    type: 2,
    name: '',
    gender: 0,
    image: '',
  }

  console.log('登录参数:', loginParams)

  // 调用真实的登录API
  const res: LoginResponse = await loginApi(loginParams)

  console.log('登录响应:', res)

  // 处理响应 - 完全匹配API文档结构
  if (res.code === 200 && res.data) {
    return {
      success: true,
      token: res.data.access_token,
      refreshToken: res.data.refresh_token,
      message: res.data.msg || '登录成功',
      data: res.data,
    }
  } else {
    throw new Error(res.msg || '登录失败，请检查账号密码')
  }
}

// 导出所有认证相关API
export default {
  passwordLogin,
}
