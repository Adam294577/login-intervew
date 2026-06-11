/**
 * 帳號相關型別定義。
 * roleLevel / status 採用 enum,值必須對應 API 文件的合法 Enum。
 */

/** 帳號角色等級(對應 API Enum) */
export enum RoleLevel {
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  USER = 'USER',
  CLIENT = 'CLIENT',
}

/** 帳號啟用狀態(對應 API Enum) */
export enum AccountStatus {
  ON = 'ON',
  OFF = 'OFF',
}

/** 後端回傳的帳號資料 */
export interface Account {
  id: string
  name: string
  email: string
  roleLevel: RoleLevel
  status: AccountStatus
  /** 建立時間,卡片顯示用(欄位若不存在則不顯示) */
  createdAt?: string
  updatedAt?: string
}

/** 新增 / 編輯帳號送出的表單資料(對應 AccountFormDto) */
export interface AccountFormDto {
  name: string
  email: string
  roleLevel: RoleLevel
  status: AccountStatus
}

/** 角色等級對應的中文顯示文字 */
export const ROLE_LABEL: Record<RoleLevel, string> = {
  [RoleLevel.ADMIN]: '管理員',
  [RoleLevel.EDITOR]: '編輯',
  [RoleLevel.USER]: '用戶',
  [RoleLevel.CLIENT]: '訪客',
}

/** 狀態對應的中文顯示文字 */
export const STATUS_LABEL: Record<AccountStatus, string> = {
  [AccountStatus.ON]: '啟用',
  [AccountStatus.OFF]: '停用',
}
