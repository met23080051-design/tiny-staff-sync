export type IngredientKey =
  | 'hatCaPhe'
  | 'suaDac'
  | 'suaTuoi'
  | 'nuocColdBrew'
  | 'botCacao'
  | 'botMatcha'
  | 'cotDua'
  | 'laTraDen'
  | 'laTraOlong'
  | 'laTraShanTuyet'
  | 'hatSen'
  | 'mutMo'
  | 'mutMe'
  | 'latChanhVang'
  | 'latDao'
  | 'quytDau'
  | 'huongDuongViDua'
  | 'huongDuongNguyenBan'

export type StockMap = Record<IngredientKey, number>

export const INGREDIENT_LABELS: Record<IngredientKey, string> = {
  hatCaPhe:             'Hạt cà phê (g)',
  suaDac:               'Sữa đặc (ml)',
  suaTuoi:              'Sữa tươi (ml)',
  nuocColdBrew:         'Nước Cold Brew (ml)',
  botCacao:             'Bột cacao (g)',
  botMatcha:            'Bột matcha (g)',
  cotDua:               'Cốt dừa (ml)',
  laTraDen:             'Lá trà đen (g)',
  laTraOlong:           'Lá trà ô long (g)',
  laTraShanTuyet:       'Lá trà shan tuyết (g)',
  hatSen:               'Hạt sen (g)',
  mutMo:                'Mứt mơ (g)',
  mutMe:                'Mứt me (g)',
  latChanhVang:         'Lát chanh vàng',
  latDao:               'Lát đào',
  quytDau:              'Dâu quýt (phần)',
  huongDuongViDua:      'Hướng dương vị dừa (gói)',
  huongDuongNguyenBan:  'Hướng dương nguyên vị (gói)',
}

export const INITIAL_STOCK: StockMap = {
  hatCaPhe:             5000,
  suaDac:               4000,
  suaTuoi:              5000,
  nuocColdBrew:         3000,
  botCacao:             1000,
  botMatcha:            1000,
  cotDua:               2000,
  laTraDen:             2000,
  laTraOlong:           2000,
  laTraShanTuyet:       1000,
  hatSen:               1500,
  mutMo:                1000,
  mutMe:                1000,
  latChanhVang:         100,
  latDao:               100,
  quytDau:              100,
  huongDuongViDua:      50,
  huongDuongNguyenBan:  50,
}

export type Recipe = Partial<Record<IngredientKey, number>>

export const RECIPE_MAP: Record<string, Recipe> = {
  // ─── COFFEE BY ROBUSTA ───
  r1:  { hatCaPhe: 25 },
  r2:  { hatCaPhe: 20, suaDac: 40 },
  r3:  { hatCaPhe: 15, suaDac: 40, suaTuoi: 100 },
  r4:  { hatCaPhe: 20, suaDac: 30, suaTuoi: 30 },

  // ─── COFFEE BY ARABICA ───
  a1:  { hatCaPhe: 20 },
  a2:  { hatCaPhe: 20, suaTuoi: 120 },
  a3:  { hatCaPhe: 20, suaTuoi: 150 },
  a4:  { hatCaPhe: 20 },

  // ─── COLD BREW COFFEE ───
  cb1: { nuocColdBrew: 150 },
  cb2: { nuocColdBrew: 120, quytDau: 2 },
  cb3: { nuocColdBrew: 120, latChanhVang: 2 },
  cb4: { nuocColdBrew: 120, suaDac: 20, suaTuoi: 30 },
  cb5: { nuocColdBrew: 120 },

  // ─── COCOA & MATCHA ───
  cm1: { botCacao: 20, suaDac: 40, suaTuoi: 50 },
  cm2: { botCacao: 20, suaDac: 40, suaTuoi: 80 },
  cm3: { botCacao: 20, suaDac: 35, suaTuoi: 50 },
  cm4: { botMatcha: 15, suaDac: 30, suaTuoi: 120 },
  cm5: { botMatcha: 15, suaDac: 30, suaTuoi: 100, quytDau: 1 },
  cm6: { botMatcha: 15, suaDac: 30, suaTuoi: 100 },
  cm7: { botMatcha: 20, suaDac: 45, cotDua: 30 },

  // ─── TRÀ SỮA ĐẬM VỊ ───
  ts1: { laTraOlong: 15, suaDac: 40, suaTuoi: 40 },
  ts2: { laTraDen: 15, suaDac: 40, suaTuoi: 40 },
  ts3: { laTraShanTuyet: 20, suaDac: 30, suaTuoi: 50 },
  ts4: { laTraOlong: 15, suaDac: 40, suaTuoi: 40 },
  ts5: { laTraDen: 15, suaDac: 40, suaTuoi: 40 },
  ts6: { laTraOlong: 15, suaDac: 40, suaTuoi: 40 },

  // ─── TRÀ HOA QUẢ ───
  thq1: { laTraDen: 15, latChanhVang: 2 },
  thq2: { laTraDen: 15, suaDac: 20, suaTuoi: 30 },
  thq3: { laTraDen: 10, mutMo: 40 },
  thq4: { laTraOlong: 15, quytDau: 2 },
  thq5: { laTraOlong: 15, latDao: 2, mutMe: 30 },
  thq6: { laTraOlong: 15, suaDac: 20, suaTuoi: 30 },
  thq7: { laTraOlong: 10, latDao: 1 },
  thq8: { laTraOlong: 10, mutMo: 20 },
  thq9: { laTraOlong: 10, mutMe: 20 },

  // ─── HEALTHY ───
  h1:  { suaTuoi: 100 },
  h2:  { suaTuoi: 100 },
  h3:  { suaTuoi: 50 },
  h4:  { suaTuoi: 50 },
  h5:  { suaTuoi: 100, suaDac: 30 },
  h6:  { latChanhVang: 3 },
  h7:  { latChanhVang: 2 },
  h8:  { latChanhVang: 2 },

  // ─── SNACK ───
  s1:  { huongDuongNguyenBan: 1 },
  s2:  { huongDuongViDua: 1 },
}

export function canMakeItem(itemId: string, qty: number, stock: StockMap): boolean {
  const recipe = RECIPE_MAP[itemId]
  if (!recipe) return true
  for (const [key, cost] of Object.entries(recipe)) {
    if (stock[key as IngredientKey] < cost! * qty) return false
  }
  return true
}

export function getOutOfStockIds(stock: StockMap): Set<string> {
  const out = new Set<string>()
  for (const [itemId, recipe] of Object.entries(RECIPE_MAP)) {
    for (const [key, cost] of Object.entries(recipe)) {
      if (stock[key as IngredientKey] < cost!) {
        out.add(itemId)
        break
      }
    }
  }
  return out
}
