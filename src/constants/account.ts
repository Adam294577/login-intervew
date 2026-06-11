import {
  AccountStatus,
  ROLE_LABEL,
  RoleLevel,
  STATUS_LABEL,
} from '@/types/account'

/** 下拉選單選項通用型別 */
export interface SelectOption<T> {
  label: string
  value: T
}

/** 角色下拉選項(由 enum 自動產生,單一資料來源) */
export const ROLE_OPTIONS: SelectOption<RoleLevel>[] = Object.values(
  RoleLevel,
).map((value) => ({ value, label: ROLE_LABEL[value] }))

/** 狀態下拉選項 */
export const STATUS_OPTIONS: SelectOption<AccountStatus>[] = Object.values(
  AccountStatus,
).map((value) => ({ value, label: STATUS_LABEL[value] }))
