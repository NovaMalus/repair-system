/**
 * 认证接口（design.md §3.1，三端共用）。
 */
import { http } from './request'
import type { LoginResponse, RegisterPayload, UserInfo } from '@/types/api'

/** 登录：返回 token + 用户信息 */
export function login(username: string, password: string): Promise<LoginResponse> {
  return http.post<LoginResponse>('/api/auth/login', { username, password })
}

/** 当前登录用户信息（GET /api/auth/me，返回最新 user） */
export function getMe(): Promise<UserInfo> {
  return http.get<UserInfo>('/api/auth/me')
}

/** 双角色注册（报修人直接通过；师傅进入待审核） */
export function register(payload: RegisterPayload): Promise<void> {
  return http.post<void>('/api/auth/register', payload)
}

/** 忘记密码申请：校验账号存在后通知所有启用管理员 */
export function forgotPassword(username: string): Promise<void> {
  return http.post<void>('/api/auth/forgot-password', { username })
}

/** 忘记密码自助重置：校验已批准后改密，成功后回写未批准 */
export function resetPassword(username: string, newPassword: string): Promise<void> {
  return http.post<void>('/api/auth/reset-password', { username, newPassword })
}

/** 修改密码（校验原密码，成功后需重新登录） */
export function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  return http.put<void>('/api/auth/password', { oldPassword, newPassword })
}
