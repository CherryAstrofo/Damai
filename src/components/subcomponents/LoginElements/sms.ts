import { loginApi, sendCodeApi } from '@/api/user'
import type { LoginParams, LoginResponse } from '@/types/userType'

// 是否启用 Mock 模式
const USE_MOCK = true // 开发时设为 true，上线改为 false

// Mock 响应数据 - 完全匹配API文档
const mockSmsLoginResponse: LoginResponse = {
  code: 200,
  msg: 'success',
  data: {
    access_token:
      'eyJhbGcOiJIUzI1NiJ9.eyJ1c2VyU3RhdHVzIjoxLCJ1c2VyQWNjb3VudCI6IjEzODAwMTM4MDAwIiwidXNlcklkIjoxMTU0MzcwMDI0MzM3NTcxODQsInVzZXJuYW1lIjoi5paw5bCP5piOIiwiZXhwIjoxNzY1Njg3OTc0fQ.mock_sms_token_123456',
    refresh_token: 'refresh_token_string',
    msg: '验证码登录成功',
  },
}

// Mock 发送验证码
const mockSendSmsCode = (phone: string, areaCode: string): Promise<LoginResponse> => {
  console.log('Mock 发送验证码:', { phone, areaCode })

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        msg: '验证码发送成功',
        data: null,
      })
    }, 800)
  })
}

// Mock 验证码登录
const mockSmsLoginApi = (params: LoginParams): Promise<LoginResponse> => {
  console.log('Mock 验证码登录请求:', params)

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 验证码正确时返回成功
      if (params.code === '123456') {
        resolve(mockSmsLoginResponse)
      } else {
        // 这里需要返回 LoginResponse 类型
        resolve({
          code: 400,
          msg: '验证码错误或已过期',
          data: null,
        })
      }
    }, 800)
  })
}

/**
 * 发送短信验证码
 * @param phone 手机号
 * @param areaCode 区号（如+86）
 * @returns Promise<发送结果>
 */
export const sendSmsCode = async (phone: string, areaCode: string = '+86') => {
  if (!phone.trim()) {
    throw new Error('请输入手机号')
  }

  if (!/^1[3-9]\d{9}$/.test(phone.trim())) {
    throw new Error('请输入正确的手机号')
  }

  console.log('发送验证码到:', { phone, areaCode })

  if (USE_MOCK) {
    return await mockSendSmsCode(phone, areaCode)
  } else {
    // 调用已有的 sendCodeApi，可能需要根据后端要求调整参数
    return await sendCodeApi(phone) // 或者 `${areaCode}${phone}`
  }
}

/**
 * 验证码登录接口
 * @param phone 手机号
 * @param captcha 验证码
 * @param areaCode 区号
 * @returns Promise<登录结果>
 */
export const smsLogin = async (phone: string, captcha: string, areaCode: string = '+86') => {
  // 参数验证
  if (!phone.trim()) {
    throw new Error('请输入手机号')
  }

  if (!captcha.trim()) {
    throw new Error('请输入验证码')
  }

  if (!/^1[3-9]\d{9}$/.test(phone.trim())) {
    throw new Error('请输入正确的手机号')
  }

  // 构建登录参数 - 匹配API文档数据结构
  const loginParams: LoginParams = {
    account: phone.trim(), // 手机号作为账号
    password: '', // 验证码登录时密码为空
    email: '', // 邮箱为空
    code: captcha.trim(), // 验证码
    type: 3, // 3表示验证码登入
  }

  console.log('验证码登录参数:', loginParams)

  let res: LoginResponse

  // 使用Mock或真实接口
  if (USE_MOCK) {
    res = await mockSmsLoginApi(loginParams)
  } else {
    const response = await loginApi(loginParams)
    res = response as LoginResponse // 类型断言
  }

  console.log('验证码登录响应:', res)

  // 处理响应 - 匹配API文档结构
  if (res.code === 200 && res.data) {
    return {
      success: true,
      token: res.data.access_token,
      refreshToken: res.data.refresh_token,
      message: res.data.msg || '验证码登录成功',
      data: res.data,
    }
  } else {
    throw new Error(res.msg || '登录失败，请检查验证码')
  }
}

// 导出所有短信登录相关API
export default {
  sendSmsCode,
  smsLogin,
}
