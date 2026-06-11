import request from '@/api/request'
import type { Account, AccountFormDto } from '@/types/account'

/** 列表查詢參數(API 支援以 name / email 過濾) */
export interface AccountQuery {
  name?: string
  email?: string
}

/** 帳號相關 API */
export const accountApi = {
  /** 取得帳號列表 */
  getList(params?: AccountQuery) {
    return request.get<Account[]>('/accounts', { params })
  },

  /** 取得單一帳號 */
  getOne(id: string) {
    return request.get<Account>(`/account/${id}`)
  },

  /** 新增帳號 */
  create(data: AccountFormDto) {
    return request.post<Account>('/create-account', data)
  },

  /** 更新帳號 */
  update(id: string, data: AccountFormDto) {
    return request.patch<Account>(`/update-account/${id}`, data)
  },

  /** 刪除帳號 */
  remove(id: string) {
    return request.delete(`/delete-account/${id}`)
  },
}
