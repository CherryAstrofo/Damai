import axios from 'axios'
import type {
  SearchShowsParams,
  ApiResponse,
  SearchShowsData,
  ShowRecord,
  SuggestionItem,
} from '@/types/showType'

// 基础URL配置
const BASE_URL = 'http://127.0.0.1:4523/m1/7377636-7109693-default'

// 创建axios实例
const request = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * 搜索演出
 * @param params 搜索参数
 * @returns Promise<ApiResponse<SearchShowsData>>
 */
export const searchShows = (params: SearchShowsParams) => {
  return request.get<ApiResponse<SearchShowsData>>('/user/show/search', {
    params,
  })
}

/**
 * 获取搜索建议（基于搜索关键词）
 * @param keyword 搜索关键词
 * @param city 城市（可选）
 * @returns Promise<SuggestionItem[]> 转换后的建议列表
 */
export const getSearchSuggestions = async (
  keyword: string,
  city?: string,
): Promise<SuggestionItem[]> => {
  try {
    const response = await searchShows({
      keyword,
      city,
      sortId: 1, // 默认排序
    })

    if (response.data.code === 1 && response.data.data.records) {
      // 将API返回的records转换为SuggestionItem格式
      return response.data.data.records.map((record: ShowRecord) => ({
        id: record.id,
        text: record.title,
        type: record.sortName,
        actors: record.actors,
        hasStock: record.hasStock,
        image: record.image,
        // 可以根据sortName动态设置图标
        icon: getIconBySortName(record.sortName),
      }))
    }

    return []
  } catch (error) {
    console.error('获取搜索建议失败:', error)
    return []
  }
}

/**
 * 根据分类名称获取图标
 * @param sortName 分类名称
 * @returns 图标字符
 */
const getIconBySortName = (sortName: string): string => {
  const iconMap: Record<string, string> = {
    演唱会: '🎤',
    体育: '⚽',
    音乐: '🎵',
    音乐节: '🎷',
    展会: '🎪',
    曲艺: '🎭',
    话剧: '🎬',
    电竞: '🎮',
    电影: '🎬',
    电视剧: '📺',
    综艺: '📹',
  }

  return iconMap[sortName] || '🔍'
}

/**
 * 获取热门搜索（无关键词时的默认推荐）
 * @param city 城市（可选）
 * @returns Promise<SuggestionItem[]>
 */
export const getHotSearches = async (city?: string): Promise<SuggestionItem[]> => {
  // 没有关键词时，可以获取热门演出的推荐
  return getSearchSuggestions('', city)
}

/**
 * 根据建议项跳转到分类页
 * @param suggestion 建议项
 * @returns 路由对象
 */
export const getCategoryRouteFromSuggestion = (suggestion: SuggestionItem) => {
  return {
    path: '/category',
    query: {
      q: suggestion.text,
      type: suggestion.type || '',
      source: 'suggestion',
      showId: suggestion.id.toString(), // 可选，用于精确跳转
    },
  }
}
