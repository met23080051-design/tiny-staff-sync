import { createContext, useContext, useState, useCallback, useMemo, useEffect, useRef, type ReactNode } from 'react'
import {
  INITIAL_STOCK,
  RECIPE_MAP,
  getOutOfStockIds,
  type StockMap,
  type IngredientKey,
} from '../data/inventory'
import type { OrderItem } from './OrderQueueContext'

interface InventoryContextValue {
  stock: StockMap
  outOfStockIds: Set<string>
  deductOrder: (items: OrderItem[]) => void
  restockItem: (key: IngredientKey, amount: number) => void
}

const InventoryContext = createContext<InventoryContextValue | null>(null)

const CHANNEL_NAME = 'tiny-inventory'

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [stock, setStock] = useState<StockMap>({ ...INITIAL_STOCK })
  const channelRef = useRef<BroadcastChannel | null>(null)
  const isRemoteUpdate = useRef(false)

  useEffect(() => {
    const ch = new BroadcastChannel(CHANNEL_NAME)
    channelRef.current = ch
    ch.onmessage = (e) => {
      isRemoteUpdate.current = true
      setStock(e.data as StockMap)
    }
    return () => ch.close()
  }, [])

  function broadcast(next: StockMap) {
    channelRef.current?.postMessage(next)
  }

  useEffect(() => {
    if (isRemoteUpdate.current) {
      isRemoteUpdate.current = false
      return
    }
    broadcast(stock)
  }, [stock])

  const deductOrder = useCallback((items: OrderItem[]) => {
    setStock((prev) => {
      const next = { ...prev }
      for (const item of items) {
        const recipe = RECIPE_MAP[item.itemId]
        if (!recipe) continue
        for (const [key, cost] of Object.entries(recipe)) {
          next[key as IngredientKey] = Math.max(0, next[key as IngredientKey] - cost! * item.qty)
        }
      }
      broadcast(next)
      return next
    })
  }, [])

  const restockItem = useCallback((key: IngredientKey, amount: number) => {
    setStock((prev) => {
      const next = { ...prev, [key]: prev[key] + amount }
      broadcast(next)
      return next
    })
  }, [])

  const outOfStockIds = useMemo(() => getOutOfStockIds(stock), [stock])

  return (
    <InventoryContext.Provider value={{ stock, outOfStockIds, deductOrder, restockItem }}>
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  const ctx = useContext(InventoryContext)
  if (!ctx) throw new Error('useInventory must be used within InventoryProvider')
  return ctx
}
