export interface MenuItem {
  id: string
  name: string
  price: number
}

export interface MenuCategory {
  id: string
  label: string
  items: MenuItem[]
}

export const MENU: MenuCategory[] = [
  // ─── COFFEE AND MORE ───
  {
    id: 'robusta',
    label: 'COFFEE BY ROBUSTA',
    items: [
      { id: 'r1', name: 'Cà phê đen',              price: 40000 },
      { id: 'r2', name: 'Cà phê sữa (nâu)',        price: 45000 },
      { id: 'r3', name: 'Bạc xỉu truyền thống',    price: 55000 },
      { id: 'r4', name: 'Cà phê muối',              price: 60000 },
    ],
  },
  {
    id: 'arabica',
    label: 'COFFEE BY ARABICA',
    items: [
      { id: 'a1', name: 'Espresso',                 price: 50000 },
      { id: 'a2', name: 'Cappuccino',               price: 65000 },
      { id: 'a3', name: 'Latte',                    price: 65000 },
      { id: 'a4', name: 'Americano',                price: 60000 },
    ],
  },
  {
    id: 'coldbrew',
    label: 'COLD BREW COFFEE',
    items: [
      { id: 'cb1', name: 'Cold brew nguyên bản',    price: 55000 },
      { id: 'cb2', name: 'Cold brew dâu quýt',      price: 65000 },
      { id: 'cb3', name: 'Cold brew chanh vàng',     price: 65000 },
      { id: 'cb4', name: 'Cold brew muối',           price: 65000 },
      { id: 'cb5', name: 'Cold brew khế ớt',         price: 65000 },
    ],
  },
  {
    id: 'cocoa-matcha',
    label: 'COCOA & MATCHA',
    items: [
      { id: 'cm1', name: 'Ca cao nguyên bản',       price: 55000 },
      { id: 'cm2', name: 'Ca cao kem sữa',          price: 60000 },
      { id: 'cm3', name: 'Ca cao muối',              price: 60000 },
      { id: 'cm4', name: 'Matcha latte',             price: 55000 },
      { id: 'cm5', name: 'Matcha dâu tây',           price: 65000 },
      { id: 'cm6', name: 'Matcha xôi xoài',          price: 65000 },
      { id: 'cm7', name: 'Matcha đá xay',            price: 65000 },
    ],
  },

  // ─── TEA AND MORE ───
  {
    id: 'tra-sua',
    label: 'TRÀ SỮA ĐẬM VỊ',
    items: [
      { id: 'ts1', name: 'Trà ô long',              price: 65000 },
      { id: 'ts2', name: 'Hồng trà',                price: 65000 },
      { id: 'ts3', name: 'Trà shan tuyết cổ thụ',   price: 75000 },
      { id: 'ts4', name: 'Trà phong lan',            price: 65000 },
      { id: 'ts5', name: 'Trà đại hồng bào',        price: 65000 },
      { id: 'ts6', name: 'Trà hoa nữ',              price: 65000 },
    ],
  },
  {
    id: 'tra-hoa-qua',
    label: 'TRÀ HOA QUẢ',
    items: [
      { id: 'thq1', name: 'Hồng trà chanh vàng',    price: 60000 },
      { id: 'thq2', name: 'Hồng trà kem mặn',       price: 60000 },
      { id: 'thq3', name: 'Trà mơ xứ Đoài',         price: 60000 },
      { id: 'thq4', name: 'Ô long dâu quýt',        price: 60000 },
      { id: 'thq5', name: 'Ô long đào me',           price: 60000 },
      { id: 'thq6', name: 'Ô long kem mặn',          price: 60000 },
      { id: 'thq7', name: 'Thanh trúc vải thiều',    price: 60000 },
      { id: 'thq8', name: 'Thanh trúc mận hoa',      price: 60000 },
      { id: 'thq9', name: 'Thanh trúc măng cụt',     price: 60000 },
    ],
  },
  {
    id: 'healthy',
    label: 'HEALTHY',
    items: [
      { id: 'h1', name: 'Sữa chua đánh đá',        price: 60000 },
      { id: 'h2', name: 'Sữa chua xôi xoài',       price: 65000 },
      { id: 'h3', name: 'Yakult lá nếp',            price: 65000 },
      { id: 'h4', name: 'Yakult bưởi hồng',         price: 65000 },
      { id: 'h5', name: 'Sinh tố bơ',               price: 65000 },
      { id: 'h6', name: 'Cam vắt',                  price: 60000 },
      { id: 'h7', name: 'Chanh leo nguyên bản',     price: 55000 },
      { id: 'h8', name: 'Chanh sả mật ong',         price: 55000 },
    ],
  },
  {
    id: 'snack',
    label: 'SNACK',
    items: [
      { id: 's1', name: 'Hướng dương nguyên vị',    price: 30000 },
      { id: 's2', name: 'Hướng dương vị dừa',       price: 30000 },
      { id: 's3', name: 'Sách cũ (kg)',             price: 80000 },
    ],
  },
]
