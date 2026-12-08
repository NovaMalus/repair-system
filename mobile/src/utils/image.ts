/**
 * 图片 URL 兜底解析工具。
 * 后端上传接口（FileService）返回的 URL 依赖请求 Host，反代改写 Host 时可能退化为
 * 相对路径（如 /uploads/xxx），移动端直接渲染会 404。此处对相对路径统一拼接
 * API 根地址（VITE_API_BASE_URL），绝对路径（http/https/data/blob）原样返回。
 */
import { BASE_URL } from '@/api/request'

/** 判断是否为绝对 URL（含协议头）或本地临时文件（blob/data/临时路径） */
function isAbsolute(url: string): boolean {
  return /^(https?:)?\/\//i.test(url) || url.startsWith('blob:') || url.startsWith('data:')
}

/** 把后端图片 URL 解析为可直接渲染的地址 */
export function resolveImageUrl(url: string | null | undefined): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  if (isAbsolute(trimmed)) return trimmed
  // 相对路径（如 /uploads/xxx）：拼上 API 根地址；BASE_URL 为空时保持相对路径走同源
  if (trimmed.startsWith('/')) {
    return BASE_URL ? BASE_URL + trimmed : trimmed
  }
  return trimmed
}
