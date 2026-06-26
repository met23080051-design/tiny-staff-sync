import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from 'react'

export interface OrderItem {
  itemId: string
  name: string
  price: number
  qty: number
}

export type OrderStatus = 1 | 2 | 3 | 4

export interface Order {
  id: string
  items: OrderItem[]
  total: number
  createdAt: Date
  createdBy: string
  status: OrderStatus
  claimedBy?: string
}

interface SerializedOrder extends Omit<Order, 'createdAt'> {
  createdAt: string
}

interface OrderQueueContextValue {
  queue: Order[]
  dispatch: (order: Omit<Order, 'status'>) => void
  claimOrder: (orderId: string, baristaCode: string) => void
  completeOrder: (orderId: string) => void
  deliverOrder: (orderId: string) => void
}

const OrderQueueContext = createContext<OrderQueueContextValue | null>(null)

const CHANNEL_NAME = 'tiny-order-queue'

function serialize(queue: Order[]): SerializedOrder[] {
  return queue.map((o) => ({ ...o, createdAt: o.createdAt.toISOString() }))
}

function deserialize(data: SerializedOrder[]): Order[] {
  return data.map((o) => ({ ...o, createdAt: new Date(o.createdAt) }))
}

interface ProviderProps {
  children: ReactNode
  onOrderComplete?: (order: Order) => void
}

export function OrderQueueProvider({ children, onOrderComplete }: ProviderProps) {
  const [queue, setQueue] = useState<Order[]>([])
  const channelRef = useRef<BroadcastChannel | null>(null)
  const isRemoteUpdate = useRef(false)

  useEffect(() => {
    const ch = new BroadcastChannel(CHANNEL_NAME)
    channelRef.current = ch
    ch.onmessage = (e) => {
      const incoming = deserialize(e.data.queue as SerializedOrder[])
      const completedIds: string[] = e.data.completedIds ?? []
      isRemoteUpdate.current = true
      setQueue(incoming)
      if (onOrderComplete && completedIds.length > 0) {
        for (const id of completedIds) {
          const order = incoming.find((o) => o.id === id)
          if (order) onOrderComplete(order)
        }
      }
    }
    return () => ch.close()
  }, [onOrderComplete])

  function broadcast(next: Order[], completedIds: string[] = []) {
    channelRef.current?.postMessage({ queue: serialize(next), completedIds })
  }

  useEffect(() => {
    if (isRemoteUpdate.current) {
      isRemoteUpdate.current = false
      return
    }
    broadcast(queue)
  }, [queue])

  const dispatch = useCallback((order: Omit<Order, 'status'>) => {
    setQueue((prev) => {
      const next = [...prev, { ...order, status: 1 as const }]
      broadcast(next)
      return next
    })
  }, [])

  const claimOrder = useCallback((orderId: string, baristaCode: string) => {
    setQueue((prev) => {
      const next = prev.map((o) =>
        o.id === orderId && o.status === 1
          ? { ...o, status: 2 as const, claimedBy: baristaCode }
          : o
      )
      broadcast(next)
      return next
    })
  }, [])

  const completeOrder = useCallback((orderId: string) => {
    setQueue((prev) => {
      const next = prev.map((o) =>
        o.id === orderId && o.status === 2
          ? { ...o, status: 3 as const }
          : o
      )
      const completed = next.find((o) => o.id === orderId && o.status === 3)
      if (completed && onOrderComplete) onOrderComplete(completed)
      broadcast(next, completed ? [completed.id] : [])
      return next
    })
  }, [onOrderComplete])

  const deliverOrder = useCallback((orderId: string) => {
    setQueue((prev) => {
      const next = prev.map((o) =>
        o.id === orderId && o.status === 3
          ? { ...o, status: 4 as const }
          : o
      )
      broadcast(next)
      return next
    })
  }, [])

  return (
    <OrderQueueContext.Provider value={{ queue, dispatch, claimOrder, completeOrder, deliverOrder }}>
      {children}
    </OrderQueueContext.Provider>
  )
}

export function useOrderQueue() {
  const ctx = useContext(OrderQueueContext)
  if (!ctx) throw new Error('useOrderQueue must be used within OrderQueueProvider')
  return ctx
}
