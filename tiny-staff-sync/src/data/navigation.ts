import type { DeptPrefix } from './credentials'

export interface NavItem {
  id: string
  label: string
  icon: string
}

const NAV_BY_DEPT: Record<DeptPrefix, NavItem[]> = {
  '21': [
    { id: 'home',      label: 'Trang chủ',             icon: 'home' },
    { id: 'kho',       label: 'Kho hàng',              icon: 'warehouse' },
    { id: 'pos',       label: 'Màn hình đặt món POS',  icon: 'pos' },
  ],
  '20': [
    { id: 'home',      label: 'Trang chủ',             icon: 'home' },
    { id: 'kho',       label: 'Kho hàng',              icon: 'warehouse' },
    { id: 'pending',   label: 'Đơn hàng chờ làm',      icon: 'pending' },
    { id: 'done',      label: 'Đơn hoàn thành',        icon: 'done' },
  ],
  '22': [
    { id: 'home',      label: 'Trang chủ',             icon: 'home' },
    { id: 'delivery',  label: 'Trạm chuẩn bị đưa đồ', icon: 'delivery' },
  ],
}

export function getNavItems(prefix: DeptPrefix): NavItem[] {
  return NAV_BY_DEPT[prefix]
}
