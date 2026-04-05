// 请求参数类型
export interface SearchShowsParams {
  keyword?: string // 搜索关键词
  city?: string // 城市
  sortId?: number // 排序ID
}

// 演员信息
export interface Actor {
  id: number // 演员ID
  showId: number // 演出ID
  name: string // 演员姓名
}

// 演出记录
export interface ShowRecord {
  id: number // 演出ID
  title: string // 演出标题
  image: string | null // 图片URL
  city: string // 城市
  venueName: string // 场馆名称
  sortName: string // 分类名称
  actors: Actor[] // 演员列表
  hasStock: boolean // 是否有库存
}

// 响应数据
export interface SearchShowsData {
  code: number
  data: any
  total: number // 总记录数
  records: ShowRecord[] // 演出记录列表
}

// API响应结构
export interface ApiResponse<T = any> {
  code: number // 状态码
  msg: string | null // 提示信息
  data: T // 响应数据
}

// 搜索建议项类型（用于SearchSuggestions组件）
export interface SuggestionItem {
  id: number
  text: string // 对应title或搜索关键词
  type: string // 对应sortName
  icon?: string // 图标（可由前端根据type生成）
  actors?: Actor[] // 演员列表
  hasStock?: boolean // 是否有库存
  image?: string | null // 图片
}
