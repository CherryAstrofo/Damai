// utils/format.ts
/**
 * 格式化日期
 * @param dateString 日期字符串
 * @returns 格式化后的日期字符串
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return dateString
  }
}

/**
 * 验证图片文件
 * @param file 文件对象
 * @returns 验证结果和错误信息
 */
export const validateImageFile = (file: File): { valid: boolean; message?: string } => {
  // 验证文件类型
  if (!file.type.includes('image/')) {
    return { valid: false, message: '请上传图片文件' }
  }

  // 验证文件大小（2MB）
  const maxSize = 2 * 1024 * 1024
  if (file.size > maxSize) {
    return { valid: false, message: '图片大小不能超过2MB' }
  }

  return { valid: true }
}

/**
 * 创建图片预览
 * @param file 文件对象
 * @returns Promise<string> 预览URL
 */
export const createImagePreview = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target?.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
