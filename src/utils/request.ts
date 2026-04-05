import axios, { type AxiosResponse, type AxiosRequestConfig } from 'axios'

// 定义统一的响应类型
export interface ApiResponse<T = any> {
  code: number
  msg: string
  data: T
  [key: string]: any
}

// 扩展 AxiosRequestConfig，添加自定义类型
declare module 'axios' {
  export interface AxiosInstance {
    request<T = any>(config: AxiosRequestConfig): Promise<T>
    get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T>
    delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T>
    head<T = any>(url: string, config?: AxiosRequestConfig): Promise<T>
    post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
    put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
    patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
  }
}

const service = axios.create({
  baseURL: 'http://8.136.46.14:8080',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    const TEST_TOKEN =
      'eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyU3RhdHVzIjoxLCJyb2xlIjoiVVNFUiIsInVzZXJBY2NvdW50IjoicWl1c2h1aWxpbmciLCJ1c2VySWQiOjE1MTE3ODMzNTI5MDkxNjg2NCwidXNlcm5hbWUiOiLku4fmsLTngbUiLCJleHAiOjE3NzE5OTM1NjZ9.cdeJWd5B76_Z2rAYz1_Yca26WMOgJF--0Lq8xdwW2XY'
    config.headers['Authorization'] = `${TEST_TOKEN}`

    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `${token}`
    }

    return config
  },
  (error) => Promise.reject(error),
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>): any => {
    console.log('完整响应:', response.data)
    const res = response.data

    if (res.code === 200) {
      return res // 这里返回的是 ApiResponse，不是 AxiosResponse
    } else {
      return Promise.reject(new Error(res.msg || '请求失败'))
    }
  },
  (error) => {
    console.error('响应错误:', error)
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default service
