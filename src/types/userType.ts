// 注册参数类型
export interface LoginParams {
  name: string // 昵称
  account: string // 账号（手机号）
  password: string // 密码
  email: string // 邮箱
  gender: number // 性别：1男 2女 0未知
  image: string // 头像URL
  code: string // 验证码
  type: number
}

// 注册响应类型
export interface LoginResponse {
  code: number
  msg: string | null
  data: {
    access_token: string
    refresh_token: string
    msg: string
  } | null
}
