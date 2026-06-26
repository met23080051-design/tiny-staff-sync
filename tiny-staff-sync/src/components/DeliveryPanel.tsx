import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { useOrderQueue, type Order } from '../context/OrderQueueContext'

function formatTime(date: Date): string {
  return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

function formatVND(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ'
}

export default function DeliveryPanel() {
  const { queue, deliverOrder } = useOrderQueue()
  const [buzzerAlert, setBuzzerAlert] = useState<string | null>(null)

  const readyOrders = useMemo(
    () => queue.filter((o) => o.status === 3),
    [queue],
  )
  const deliveredOrders = useMemo(
    () => queue.filter((o) => o.status === 4),
    [queue],
  )

  const prevReadyCount = useRef(readyOrders.length)
  useEffect(() => {
    if (readyOrders.length > prevReadyCount.current) {
      try { navigator.vibrate?.([200, 100, 200]) } catch {}
    }
    prevReadyCount.current = readyOrders.length
  }, [readyOrders.length])

  const handleDeliver = useCallback((orderId: string) => {
    deliverOrder(orderId)
    setBuzzerAlert(orderId)
    try { navigator.vibrate?.([100, 50, 100, 50, 200]) } catch {}
    setTimeout(() => setBuzzerAlert(null), 3000)
  }, [deliverOrder])

  if (readyOrders.length === 0 && deliveredOrders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-7.5rem)] px-6">
        <div className="bg-be-card rounded-2xl shadow-sm p-8 text-center max-w-xs w-full">
          <div className="text-4xl mb-4">🧃</div>
          <h2 className="text-lg font-bold text-text mb-2">Chưa có đơn</h2>
          <p className="text-sm text-text-light leading-relaxed">
            Khi quầy pha chế hoàn thành đơn, thông báo sẽ hiện ngay tại đây.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-7.5rem)]">
      {/* Buzzer alert toast */}
      {buzzerAlert && (
        <div className="buzzer-toast bg-cam rounded-xl px-4 py-3 mb-3 flex items-center gap-3 shadow-lg">
          <span className="text-xl">📟</span>
          <div className="flex-1">
            <p className="text-white text-sm font-bold">Thẻ rung đã kích hoạt!</p>
            <p className="text-white/80 text-[10px]">
              Kích hoạt thẻ rung báo khách đến quầy lấy đồ thành công
            </p>
          </div>
        </div>
      )}

      {/* Header banner */}
      {readyOrders.length > 0 && (
        <div className="bg-cam rounded-xl px-4 py-2.5 mb-3 flex items-center gap-3">
          <span className="text-xl">🔔</span>
          <div className="flex-1">
            <p className="text-white text-sm font-bold">
              Chờ Bàn Giao — {readyOrders.length} đơn
            </p>
            <p className="text-white/70 text-[10px]">
              Vuốt phải để kích hoạt thẻ rung khách hàng →
            </p>
          </div>
        </div>
      )}

      {/* Cards */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-2">
        {readyOrders.map((order) => (
          <SwipeableDeliveryCard
            key={order.id}
            order={order}
            onDeliver={() => handleDeliver(order.id)}
          />
        ))}

        {deliveredOrders.length > 0 && (
          <>
            {readyOrders.length > 0 && (
              <div className="flex items-center gap-3 py-2">
                <div className="flex-1 h-px bg-be-dark" />
                <span className="text-[10px] text-text-light font-medium">Đã giao</span>
                <div className="flex-1 h-px bg-be-dark" />
              </div>
            )}
            {deliveredOrders.map((order) => (
              <ArchivedCard key={order.id} order={order} />
            ))}
          </>
        )}
      </div>
    </div>
  )
}

/* ─── Swipeable delivery card ─── */

const SWIPE_THRESHOLD = 100

function SwipeableDeliveryCard({ order, onDeliver }: { order: Order; onDeliver: () => void }) {
  const startX = useRef(0)
  const dragging = useRef(false)
  const [offsetX, setOffsetX] = useState(0)
  const [dismissed, setDismissed] = useState(false)

  const handleStart = useCallback((clientX: number) => {
    dragging.current = true
    startX.current = clientX
  }, [])

  const handleMove = useCallback((clientX: number) => {
    if (!dragging.current) return
    setOffsetX(Math.max(0, clientX - startX.current))
  }, [])

  const handleEnd = useCallback(() => {
    if (!dragging.current) return
    dragging.current = false
    if (offsetX >= SWIPE_THRESHOLD) {
      setDismissed(true)
      setOffsetX(400)
      setTimeout(onDeliver, 300)
    } else {
      setOffsetX(0)
    }
  }, [offsetX, onDeliver])

  if (dismissed) {
    return <div className="kds-card-exit" />
  }

  const progress = Math.min(offsetX / SWIPE_THRESHOLD, 1)

  return (
    <div className="relative overflow-hidden rounded-2xl kds-card-enter">
      {/* Reveal */}
      <div
        className="absolute inset-0 rounded-2xl flex items-center pl-5"
        style={{ backgroundColor: `rgba(232, 117, 26, ${0.12 + progress * 0.38})` }}
      >
        <div className="flex items-center gap-2 text-cam" style={{ opacity: 0.3 + progress * 0.7 }}>
          <span className="text-lg">📟</span>
          <span className="text-sm font-bold">Kích hoạt thẻ rung →</span>
        </div>
      </div>

      {/* Card */}
      <div
        className="relative bg-be-card rounded-2xl shadow-sm overflow-hidden ring-2 ring-cam/30 select-none cursor-grab active:cursor-grabbing"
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
        {/* Notification */}
        <div className="bg-cam/10 px-4 py-3 flex items-start gap-3">
          <span className="text-2xl shrink-0 mt-0.5">🔔</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-text">
              Đơn số {order.id} đã xong
            </p>
            <p className="text-xs text-text-light mt-0.5 leading-relaxed">
              Chuẩn bị khay, cốc nước, giấy lau để bàn giao khách hàng qua lấy nước.
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="px-4 py-3 space-y-2">
          {order.items.map((item) => (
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

        {/* Footer */}
        <div className="px-4 pb-3">
          <div className="flex justify-between items-center py-2 border-t border-dashed border-be-dark">
            <span className="text-xs text-text-light">{formatTime(order.createdAt)}</span>
            <span className="text-sm font-bold text-text">{formatVND(order.total)}</span>
          </div>
          <div className="mt-1 flex items-center justify-center gap-1 text-[10px] text-cam/60">
            <span>→ Vuốt phải để</span>
            <span className="font-bold">kích hoạt thẻ rung</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ArchivedCard({ order }: { order: Order }) {
  return (
    <div className="bg-be-card rounded-2xl shadow-sm overflow-hidden opacity-50 kds-card-enter">
      <div className="px-4 py-2.5 flex items-center justify-between bg-cam/5">
        <div>
          <span className="text-sm font-bold text-text">{order.id}</span>
          <span className="text-[10px] text-text-light ml-2">{formatTime(order.createdAt)}</span>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-be-dark text-text-light">
          Đã giao
        </span>
      </div>
      <div className="px-4 py-2">
        <p className="text-xs text-text-light">
          {order.items.map((i) => `${i.name}${i.qty > 1 ? ` x${i.qty}` : ''}`).join(', ')}
        </p>
      </div>
      <div className="px-4 pb-2.5">
        <div className="flex justify-between items-center pt-1.5 border-t border-dashed border-be-dark">
          <span className="text-[10px] text-text-light">Tổng</span>
          <span className="text-xs font-bold text-text-light">{formatVND(order.total)}</span>
        </div>
      </div>
    </div>
  )
}
