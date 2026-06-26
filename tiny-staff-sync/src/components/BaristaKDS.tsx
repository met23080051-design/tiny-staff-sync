import { useState, useRef, useMemo, useCallback, useEffect } from 'react'
import { useOrderQueue, type Order, type OrderStatus } from '../context/OrderQueueContext'

interface BaristaKDSProps {
  baristaCode: string
  initialTab?: 'active' | 'done'
}

const STAGE_LABELS: Record<OrderStatus, string> = {
  1: 'Đơn Mới',
  2: 'Đang Pha Chế',
  3: 'Hoàn Thành',
  4: 'Đã Giao',
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

function formatVND(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ'
}

export default function BaristaKDS({ baristaCode, initialTab = 'active' }: BaristaKDSProps) {
  const [tab, setTab] = useState<'active' | 'done'>(initialTab)
  const { queue, claimOrder, completeOrder } = useOrderQueue()

  const myBrewingOrders = useMemo(
    () => queue.filter((o) => o.status === 2 && o.claimedBy === baristaCode),
    [queue, baristaCode],
  )
  const newOrders = useMemo(
    () => queue.filter((o) => o.status === 1),
    [queue],
  )
  const otherBrewing = useMemo(
    () => queue.filter((o) => o.status === 2 && o.claimedBy !== baristaCode),
    [queue, baristaCode],
  )
  const activeOrders = useMemo(
    () => [...myBrewingOrders, ...newOrders, ...otherBrewing],
    [myBrewingOrders, newOrders, otherBrewing],
  )
  const doneOrders = useMemo(
    () => queue.filter((o) => o.status === 3),
    [queue],
  )

  const allClear = activeOrders.length === 0

  if (allClear && tab === 'active') {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-7.5rem)] px-6">
        <div className="bg-be-card rounded-2xl shadow-sm p-8 text-center max-w-xs w-full">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-lg font-bold text-text mb-2">Tuyệt vời!</h2>
          <p className="text-sm text-text-light leading-relaxed">
            Hiện tại đã hết đơn hàng chờ làm. Hãy nghỉ ngơi uống nước!
          </p>
          {doneOrders.length > 0 && (
            <button
              onClick={() => setTab('done')}
              className="mt-5 px-5 py-2.5 rounded-xl text-xs font-bold border-2 border-cam text-cam hover:bg-cam hover:text-white transition-all cursor-pointer"
            >
              Xem {doneOrders.length} đơn hoàn thành
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-7.5rem)]">
      {/* Two tabs */}
      <div className="flex gap-1.5 mb-3">
        <TabButton
          label="Đơn đang xử lý"
          count={activeOrders.length}
          active={tab === 'active'}
          onClick={() => setTab('active')}
        />
        <TabButton
          label="Hoàn Thành"
          count={doneOrders.length}
          active={tab === 'done'}
          onClick={() => setTab('done')}
        />
      </div>

      {/* Section labels for active tab */}
      {tab === 'active' && myBrewingOrders.length > 0 && newOrders.length > 0 && (
        <p className="text-[10px] text-cam font-bold mb-1.5 px-1">
          ĐANG PHA CHẾ CỦA BẠN ({myBrewingOrders.length})
        </p>
      )}

      {/* Order cards */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-2">
        {tab === 'active' ? (
          <>
            {myBrewingOrders.map((order) => (
              <SwipeableCard
                key={order.id}
                order={order}
                baristaCode={baristaCode}
                onClaim={() => claimOrder(order.id, baristaCode)}
                onComplete={() => completeOrder(order.id)}
              />
            ))}

            {myBrewingOrders.length > 0 && newOrders.length > 0 && (
              <p className="text-[10px] text-text-light font-bold pt-1 px-1">
                ĐƠN MỚI ({newOrders.length})
              </p>
            )}

            {newOrders.map((order) => (
              <SwipeableCard
                key={order.id}
                order={order}
                baristaCode={baristaCode}
                onClaim={() => claimOrder(order.id, baristaCode)}
                onComplete={() => completeOrder(order.id)}
              />
            ))}

            {otherBrewing.length > 0 && (
              <>
                <p className="text-[10px] text-text-light font-bold pt-1 px-1">
                  ĐANG PHA BỞI NGƯỜI KHÁC ({otherBrewing.length})
                </p>
                {otherBrewing.map((order) => (
                  <SwipeableCard
                    key={order.id}
                    order={order}
                    baristaCode={baristaCode}
                    onClaim={() => claimOrder(order.id, baristaCode)}
                    onComplete={() => completeOrder(order.id)}
                  />
                ))}
              </>
            )}
          </>
        ) : doneOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-text-light">
            <svg className="w-10 h-10 mb-2 opacity-40" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs">Chưa có đơn hoàn thành</p>
          </div>
        ) : (
          doneOrders.map((order) => (
            <StaticCard key={order.id} order={order} />
          ))
        )}
      </div>
    </div>
  )
}

function TabButton({ label, count, active, onClick }: {
  label: string; count: number; active: boolean; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-1 py-2.5 rounded-xl text-xs font-bold text-center
        transition-all cursor-pointer relative
        ${active ? 'bg-cam text-white shadow-md' : 'bg-be-card text-text-light'}
      `}
    >
      {label}
      {count > 0 && (
        <span className={`absolute -top-1.5 -right-1 min-w-[20px] h-5 px-1 rounded-full text-[10px] font-bold flex items-center justify-center ${active ? 'bg-white text-cam' : 'bg-cam text-white'}`}>
          {count}
        </span>
      )}
    </button>
  )
}

/* ─── Swipeable card with claim-in-place vs complete-dismiss ─── */

const SWIPE_THRESHOLD = 100

function SwipeableCard({ order, baristaCode, onClaim, onComplete }: {
  order: Order; baristaCode: string; onClaim: () => void; onComplete: () => void
}) {
  const startX = useRef(0)
  const dragging = useRef(false)
  const [offsetX, setOffsetX] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'claimed' | 'dismissed'>('idle')
  const [highlight, setHighlight] = useState(false)

  const isMine = order.claimedBy === baristaCode
  const isLockedByOther = order.status === 2 && !isMine
  const canSwipe = order.status === 1 || (order.status === 2 && isMine)
  const actionLabel = order.status === 1 ? 'Nhận đơn →' : 'Hoàn thành →'

  useEffect(() => {
    if (order.status === 2 && isMine && phase === 'claimed') {
      setHighlight(true)
      const t = setTimeout(() => { setHighlight(false); setPhase('idle') }, 600)
      return () => clearTimeout(t)
    }
  }, [order.status, isMine, phase])

  const handleStart = useCallback((clientX: number) => {
    if (!canSwipe || phase !== 'idle') return
    dragging.current = true
    startX.current = clientX
  }, [canSwipe, phase])

  const handleMove = useCallback((clientX: number) => {
    if (!dragging.current) return
    setOffsetX(Math.max(0, clientX - startX.current))
  }, [])

  const handleEnd = useCallback(() => {
    if (!dragging.current) return
    dragging.current = false

    if (offsetX >= SWIPE_THRESHOLD) {
      if (order.status === 1) {
        setPhase('claimed')
        setOffsetX(0)
        onClaim()
      } else {
        setPhase('dismissed')
        setOffsetX(400)
        setTimeout(onComplete, 300)
      }
    } else {
      setOffsetX(0)
    }
  }, [offsetX, order.status, onClaim, onComplete])

  if (phase === 'dismissed') {
    return <div className="kds-card-exit" />
  }

  const progress = Math.min(offsetX / SWIPE_THRESHOLD, 1)

  return (
    <div className={`relative overflow-hidden rounded-2xl kds-card-enter ${highlight ? 'kds-highlight' : ''}`}>
      {/* Reveal layer */}
      {canSwipe && (
        <div
          className="absolute inset-0 rounded-2xl flex items-center pl-5"
          style={{ backgroundColor: `rgba(232, 117, 26, ${0.12 + progress * 0.38})` }}
        >
          <div className="flex items-center gap-2 text-cam" style={{ opacity: 0.3 + progress * 0.7 }}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="text-sm font-bold">{actionLabel}</span>
          </div>
        </div>
      )}

      {/* Card */}
      <div
        className={`relative bg-be-card rounded-2xl shadow-sm overflow-hidden select-none ${
          isLockedByOther ? 'opacity-50' : ''
        } ${canSwipe ? 'cursor-grab active:cursor-grabbing' : ''}`}
        style={{
          transform: `translateX(${offsetX}px) rotate(${offsetX * 0.015}deg)`,
          transition: dragging.current ? 'none' : 'transform 0.3s cubic-bezier(.2,.8,.3,1)',
        }}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
        onMouseDown={(e) => { handleStart(e.clientX); e.preventDefault() }}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={() => { if (dragging.current) handleEnd() }}
      >
        <div className={`px-4 py-2.5 flex items-center justify-between ${
          order.status === 2 && isMine ? 'bg-cam/20' : order.status === 1 ? 'bg-cam/10' : 'bg-cam/5'
        }`}>
          <div>
            <span className="text-sm font-bold text-text">{order.id}</span>
            <span className="text-[10px] text-text-light ml-2">{formatTime(order.createdAt)}</span>
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${
            order.status === 1 ? 'bg-cam text-white' : order.status === 2 && isMine ? 'bg-cam/80 text-white' : 'bg-be-dark text-text-light'
          }`}>
            {STAGE_LABELS[order.status]}
          </span>
        </div>

        <ReceiptItems items={order.items} />

        <div className="px-4 pb-3">
          <div className="flex justify-between items-center py-2 border-t border-dashed border-be-dark">
            <span className="text-xs text-text-light">Tổng</span>
            <span className="text-sm font-bold text-text">{formatVND(order.total)}</span>
          </div>

          {isLockedByOther && (
            <p className="mt-1 text-center text-[10px] text-text-light italic">
              Đang được pha bởi nhân viên khác
            </p>
          )}
          {canSwipe && (
            <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-cam/60">
              <span>→ Vuốt phải để</span>
              <span className="font-bold">{order.status === 1 ? 'nhận đơn' : 'hoàn thành'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Shared receipt items ─── */

function ReceiptItems({ items }: { items: Order['items'] }) {
  return (
    <div className="px-4 py-3 space-y-2">
      {items.map((item) => (
        <div key={item.itemId} className="flex items-center gap-3">
          {item.qty >= 2 ? (
            <span className="shrink-0 w-10 h-10 rounded-xl bg-cam text-white text-lg font-black flex items-center justify-center shadow-sm">
              x{item.qty}
            </span>
          ) : (
            <span className="shrink-0 w-8 h-8 rounded-lg bg-be text-text text-sm font-semibold flex items-center justify-center">
              x{item.qty}
            </span>
          )}
          <div className="flex-1 min-w-0">
            <p className={`leading-tight truncate ${
              item.qty >= 2 ? 'text-base font-bold text-text' : 'text-sm font-medium text-text'
            }`}>
              {item.name}
            </p>
          </div>
          <span className="text-xs text-text-light shrink-0">
            {formatVND(item.price * item.qty)}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── Static card (completed list) ─── */

function StaticCard({ order }: { order: Order }) {
  return (
    <div className="bg-be-card rounded-2xl shadow-sm overflow-hidden opacity-75 kds-card-enter">
      <div className="px-4 py-2.5 flex items-center justify-between bg-cam/5">
        <div>
          <span className="text-sm font-bold text-text">{order.id}</span>
          <span className="text-[10px] text-text-light ml-2">{formatTime(order.createdAt)}</span>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-be-dark text-text-light">
          {STAGE_LABELS[3]}
        </span>
      </div>
      <ReceiptItems items={order.items} />
      <div className="px-4 pb-3">
        <div className="flex justify-between items-center py-2 border-t border-dashed border-be-dark">
          <span className="text-xs text-text-light">Tổng</span>
          <span className="text-sm font-bold text-text">{formatVND(order.total)}</span>
        </div>
      </div>
    </div>
  )
}
