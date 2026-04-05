import service from '@/utils/request'
import { setToken, setIsLogin } from '@/utils/token'
import type { LoginParams, LoginResponse } from '@/types/userType'

/**
 * 用户登录/注册接口
 * @param params 登录参数
 * @returns Promise<LoginResponse>
 */
export const loginApi = (params: LoginParams): Promise<LoginResponse> => {
  return service
    .post('http://127.0.0.1:4523/m1/7377636-7109693-default/user/login', params)
    .then((res) => {
      // 如果请求成功且有 token，保存到本地
      if (res.code === 200 && res.data?.access_token) {
        setToken(res.data.access_token)
        setIsLogin(true)
      }
      return res
    })
    .catch((error: any) => {
      console.error('登录失败:', error)
      throw error
    })
}

/**
 * 用户登出接口
 * @returns Promise<any>
 */
export const logoutApi = (): Promise<any> => {
  return service
    .post('http://127.0.0.1:4523/m1/7377636-7109693-default/user/login/logout')
    .then((res: any) => {
      // 无论后端是否成功，都清除本地 token
      setToken('')
      setIsLogin(false)
      return res
    })
    .catch((error: any) => {
      console.error('登出失败:', error)
      // 即使后端失败，也清除本地 token
      setToken('')
      setIsLogin(false)
      throw error
    })
}

/**
 * 发送邮箱验证码
 * @param email 邮箱地址
 * @returns Promise<any>
 */
export const sendCodeApi = (email: string): Promise<any> => {
  // 修改为 GET 请求，并将 email 作为 params 参数传递
  return service
    .get('http://127.0.0.1:4523/m1/7377636-7109693-default/user/login/phrase', {
      params: { email }, // GET 请求使用 params 传递参数
    })
    .catch((error: any) => {
      console.error('发送验证码失败:', error)
      throw error
    })
}

/**
 * 用户注册接口
 * @param params 注册参数
 * @returns Promise<RegisterResponse>
 */
export const registerApi = (params: LoginParams): Promise<LoginResponse> => {
  return service
    .post('http://127.0.0.1:4523/m1/7377636-7109693-default/user/register', params)
    .then((res) => {
      // 如果请求成功且有 token，保存到本地（注册成功后可能直接登录）
      if (res.code === 200 && res.data?.access_token) {
        setToken(res.data.access_token)
        setIsLogin(true)
      }
      return res
    })
    .catch((error: any) => {
      console.error('注册失败:', error)
      throw error
    })
}

// 导出所有用户相关 API
export default {
  loginApi,
  logoutApi,
  sendCodeApi,
  registerApi,
}
