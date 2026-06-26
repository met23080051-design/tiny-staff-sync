import { useState, useCallback, useMemo } from 'react'
import { MENU, type MenuItem } from '../data/menu'
import { useOrderQueue, type OrderItem } from '../context/OrderQueueContext'
import { useInventory } from '../context/InventoryContext'
import { canMakeItem } from '../data/inventory'

interface POSScreenProps {
  employeeCode: string
}

function formatVND(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ'
}

const CAT_EMOJI: Record<string, string> = {
  robusta: '☕',
  arabica: '☕',
  coldbrew: '🧊',
  'cocoa-matcha': '🍵',
  'tra-sua': '🧋',
  'tra-hoa-qua': '🍹',
  healthy: '🥤',
  snack: '🥜',
}

let orderCounter = 0

export default function POSScreen({ employeeCode }: POSScreenProps) {
  const [activeCat, setActiveCat] = useState(MENU[0].id)
  const [cart, setCart] = useState<OrderItem[]>([])
  const [dispatched, setDispatched] = useState(false)
  const { dispatch } = useOrderQueue()
  const { stock, outOfStockIds } = useInventory()

  const activeCategory = MENU.find((c) => c.id === activeCat)!

  const cartTotal = cart.reduce((sum, ci) => sum + ci.price * ci.qty, 0)
  const cartCount = cart.reduce((sum, ci) => sum + ci.qty, 0)

  const cartHasOOS = useMemo(
    () => cart.some((ci) => !canMakeItem(ci.itemId, ci.qty, stock)),
    [cart, stock],
  )

  const addToCart = useCallback((item: MenuItem) => {
    if (outOfStockIds.has(item.id)) return
    setDispatched(false)
    setCart((prev) => {
      const existing = prev.find((ci) => ci.itemId === item.id)
      if (existing) {
        return prev.map((ci) =>
          ci.itemId === item.id ? { ...ci, qty: ci.qty + 1 } : ci
        )
      }
      return [...prev, { itemId: item.id, name: item.name, price: item.price, qty: 1 }]
    })
  }, [outOfStockIds])

  const updateQty = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) => (ci.itemId === itemId ? { ...ci, qty: ci.qty + delta } : ci))
        .filter((ci) => ci.qty > 0)
    )
  }, [])

  const removeItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.itemId !== itemId))
  }, [])

  function handleDispatch() {
    if (cart.length === 0 || cartHasOOS) return
    orderCounter++
    const order = {
      id: `ORD-${String(orderCounter).padStart(4, '0')}`,
      items: [...cart],
      total: cartTotal,
      createdAt: new Date(),
      createdBy: employeeCode,
    }
    dispatch(order)
    setCart([])
    setDispatched(true)
    setTimeout(() => setDispatched(false), 3000)
  }

  return (
    <div className="flex gap-5 h-[calc(100vh-4.5rem)]">
      {/* ========== LEFT: Menu ========== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Category tabs */}
        <div className="flex gap-2 pb-3 overflow-x-auto scrollbar-hide">
          {MENU.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`
                shrink-0 px-4 py-2 rounded-xl text-xs font-bold
                transition-all cursor-pointer whitespace-nowrap
                ${activeCat === cat.id
                  ? 'bg-cam text-white shadow-md'
                  : 'bg-be-card text-text-light hover:bg-be-dark'
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="flex-1 overflow-y-auto pr-1">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {activeCategory.items.map((item) => {
              const inCart = cart.find((ci) => ci.itemId === item.id)
              const soldOut = outOfStockIds.has(item.id)
              return (
                <button
                  key={item.id}
                  onClick={() => addToCart(item)}
                  disabled={soldOut}
                  className={`
                    relative bg-be-card rounded-2xl p-4 text-left
                    transition-all border-2
                    ${soldOut
                      ? 'opacity-50 cursor-not-allowed border-be-dark grayscale'
                      : inCart
                        ? 'border-cam shadow-sm cursor-pointer hover:shadow-md hover:scale-[1.02] active:scale-[0.98]'
                        : 'border-transparent cursor-pointer hover:shadow-md hover:scale-[1.02] active:scale-[0.98]'
                    }
                  `}
                >
                  <div className="w-10 h-10 rounded-xl bg-cam-light flex items-center justify-center mb-3">
                    <span className="text-lg">{CAT_EMOJI[activeCategory.id] ?? '☕'}</span>
                  </div>

                  <p className="text-sm font-semibold text-text leading-tight mb-1">
                    {item.name}
                  </p>
                  <p className="text-sm font-bold text-cam">
                    {formatVND(item.price)}
                  </p>

                  {soldOut && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-lg bg-be-dark text-[10px] font-bold text-text-light uppercase">
                      Hết hàng
                    </span>
                  )}

                  {!soldOut && inCart && (
                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-cam text-white text-xs font-bold flex items-center justify-center">
                      {inCart.qty}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ========== RIGHT: Cart ========== */}
      <div className="w-80 xl:w-96 flex flex-col bg-be-card rounded-2xl shadow-sm overflow-hidden shrink-0">
        {/* Cart header */}
        <div className="px-5 py-3 border-b-2 border-be-dark flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-cam" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span className="font-bold text-text text-sm">Đơn hàng</span>
          </div>
          {cartCount > 0 && (
            <span className="text-xs font-bold text-cam bg-cam-light px-2 py-0.5 rounded-lg">
              {cartCount} món
            </span>
          )}
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-text-light">
              {dispatched ? (
                <>
                  <svg className="w-12 h-12 text-cam mb-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm font-bold text-cam">Đã truyền đơn!</p>
                  <p className="text-xs mt-1">Đơn đã gửi xuống quầy pha chế</p>
                </>
              ) : (
                <>
                  <svg className="w-10 h-10 mb-2 opacity-40" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  <p className="text-xs">Chọn món để thêm vào đơn</p>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map((ci) => {
                const itemOOS = !canMakeItem(ci.itemId, ci.qty, stock)
                return (
                  <div
                    key={ci.itemId}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                      itemOOS ? 'bg-cam/10 ring-1 ring-cam/30' : 'bg-be'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text truncate">{ci.name}</p>
                      {itemOOS ? (
                        <p className="text-[10px] font-bold text-cam">HẾT HÀNG TẠM THỜI</p>
                      ) : (
                        <p className="text-xs text-text-light">{formatVND(ci.price)}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => updateQty(ci.itemId, -1)}
                        className="w-7 h-7 rounded-lg bg-be-card flex items-center justify-center text-text-light hover:text-cam transition-colors cursor-pointer text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-text">{ci.qty}</span>
                      <button
                        onClick={() => updateQty(ci.itemId, 1)}
                        className="w-7 h-7 rounded-lg bg-be-card flex items-center justify-center text-text-light hover:text-cam transition-colors cursor-pointer text-sm font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right shrink-0 w-20">
                      <p className="text-sm font-bold text-cam">{formatVND(ci.price * ci.qty)}</p>
                      <button
                        onClick={() => removeItem(ci.itemId)}
                        className="text-[10px] text-text-light hover:text-cam transition-colors cursor-pointer"
                      >
                        Xoá
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Cart footer */}
        <div className="border-t-2 border-be-dark px-4 py-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-text-light">Tổng cộng</span>
            <span className="text-lg font-bold text-text">{formatVND(cartTotal)}</span>
          </div>

          {cartHasOOS && cart.length > 0 && (
            <p className="text-xs text-cam font-medium text-center">
              Một số món không đủ nguyên liệu — vui lòng xoá trước khi truyền đơn
            </p>
          )}

          <button
            onClick={handleDispatch}
            disabled={cart.length === 0 || cartHasOOS}
            className={`
              w-full py-3.5 rounded-xl font-bold text-sm text-white
              transition-all leading-tight
              ${cart.length > 0 && !cartHasOOS
                ? 'bg-cam hover:bg-cam-hover active:scale-[0.98] shadow-lg shadow-cam/25 cursor-pointer'
                : 'bg-be-dark text-text-light cursor-not-allowed'
              }
            `}
          >
            TRUYỀN ĐƠN XUỐNG QUẦY PHA CHẾ
          </button>
        </div>
      </div>
    </div>
  )
}
