import { useState, useCallback } from 'react'
import { useInventory } from '../context/InventoryContext'
import {
  INGREDIENT_LABELS,
  INITIAL_STOCK,
  type IngredientKey,
} from '../data/inventory'

const INGREDIENT_KEYS = Object.keys(INGREDIENT_LABELS) as IngredientKey[]

const LOW_THRESHOLD_RATIO = 0.1

const CATEGORY_MAP: Record<string, IngredientKey[]> = {
  'Cà phê': ['hatCaPhe', 'nuocColdBrew'],
  'Sữa': ['suaDac', 'suaTuoi', 'cotDua'],
  'Bột': ['botCacao', 'botMatcha'],
  'Trà': ['laTraDen', 'laTraOlong', 'laTraShanTuyet'],
  'Nguyên liệu': ['hatSen', 'mutMo', 'mutMe'],
  'Trái cây': ['latChanhVang', 'latDao', 'quytDau'],
  'Snack': ['huongDuongNguyenBan', 'huongDuongViDua'],
}

interface RestockInput {
  key: IngredientKey
  value: string
}

export default function InventoryPanel({ isDesktop }: { isDesktop: boolean }) {
  const { stock, restockItem } = useInventory()
  const [editing, setEditing] = useState<RestockInput | null>(null)

  const handleRestock = useCallback((key: IngredientKey, amount: number) => {
    if (amount > 0) restockItem(key, amount)
    setEditing(null)
  }, [restockItem])

  const totalItems = INGREDIENT_KEYS.length
  const outCount = INGREDIENT_KEYS.filter((k) => stock[k] <= 0).length
  const lowCount = INGREDIENT_KEYS.filter((k) => stock[k] > 0 && stock[k] <= INITIAL_STOCK[k] * LOW_THRESHOLD_RATIO).length

  return (
    <div className={isDesktop ? '' : ''}>
      {/* Summary bar */}
      <div className="bg-be-card rounded-xl px-4 py-3 mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-text">Kho nguyên liệu</p>
          <p className="text-[10px] text-text-light">{totalItems} mặt hàng theo dõi</p>
        </div>
        <div className="flex gap-2">
          {outCount > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-cam/15 text-cam text-[10px] font-bold">
              {outCount} hết hàng
            </span>
          )}
          {lowCount > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-cam/10 text-cam/70 text-[10px] font-bold">
              {lowCount} sắp hết
            </span>
          )}
        </div>
      </div>

      {/* Category groups */}
      <div className={isDesktop ? 'grid grid-cols-2 gap-4' : 'space-y-4'}>
        {Object.entries(CATEGORY_MAP).map(([category, keys]) => (
          <div key={category}>
            <p className="text-[10px] font-bold text-text-light uppercase tracking-wide mb-2 px-1">
              {category}
            </p>
            <div className="space-y-2">
              {keys.map((key) => {
                const current = stock[key]
                const initial = INITIAL_STOCK[key]
                const pct = Math.min((current / initial) * 100, 100)
                const isEmpty = current <= 0
                const isLow = current > 0 && current <= initial * LOW_THRESHOLD_RATIO
                const isEditing = editing?.key === key

                return (
                  <div
                    key={key}
                    className={`bg-be-card rounded-xl px-4 py-3 transition-all ${
                      isEmpty ? 'ring-2 ring-cam/40' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        {isEmpty && <span className="shrink-0">🚨</span>}
                        <span className={`text-sm font-semibold truncate ${
                          isEmpty ? 'text-cam' : 'text-text'
                        }`}>
                          {INGREDIENT_LABELS[key]}
                        </span>
                      </div>

                      {isEmpty && (
                        <span className="shrink-0 text-[9px] font-bold text-cam bg-cam/15 px-1.5 py-0.5 rounded-md ml-2">
                          ĐANG HẾT HÀNG
                        </span>
                      )}
                      {isLow && !isEmpty && (
                        <span className="shrink-0 text-[9px] font-bold text-cam/70 bg-cam/10 px-1.5 py-0.5 rounded-md ml-2">
                          SẮP HẾT
                        </span>
                      )}
                    </div>

                    {/* Progress bar */}
                    <div className="h-1.5 rounded-full bg-be-dark overflow-hidden mb-2">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isEmpty ? 'bg-cam' : isLow ? 'bg-cam/70' : 'bg-cam/40'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${
                        isEmpty ? 'text-cam' : 'text-text'
                      }`}>
                        {current.toLocaleString('vi-VN')}
                        <span className="font-normal text-text-light"> / {initial.toLocaleString('vi-VN')}</span>
                      </span>

                      {/* Restock */}
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            autoFocus
                            value={editing.value}
                            onChange={(e) => setEditing({ key, value: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleRestock(key, Number(editing.value) || 0)
                              if (e.key === 'Escape') setEditing(null)
                            }}
                            className="w-16 px-2 py-1 rounded-lg border border-cam bg-be text-text text-xs text-center outline-none focus:border-cam"
                            placeholder="500"
                          />
                          <button
                            onClick={() => handleRestock(key, Number(editing.value) || 0)}
                            className="px-2 py-1 rounded-lg bg-cam text-white text-[10px] font-bold cursor-pointer hover:bg-cam-hover transition-colors"
                          >
                            OK
                          </button>
                          <button
                            onClick={() => setEditing(null)}
                            className="px-1.5 py-1 rounded-lg text-text-light text-[10px] cursor-pointer hover:text-text transition-colors"
                          >
                            Huỷ
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setEditing({ key, value: '500' })}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cam text-white text-[10px] font-bold cursor-pointer hover:bg-cam-hover active:scale-[0.97] transition-all"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                          </svg>
                          Tự Fill Đồ
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
