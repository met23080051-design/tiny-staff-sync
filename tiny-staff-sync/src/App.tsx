import { useState, type ReactNode } from 'react'
import './App.css'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'
import { InventoryProvider, useInventory } from './context/InventoryContext'
import { OrderQueueProvider } from './context/OrderQueueContext'
import { findEmployee, getAttendanceStatus, type Employee } from './data/credentials'

interface Session {
  employee: Employee
  status: string
  loginTime: Date
}

function OrderBridge({ children }: { children: ReactNode }) {
  const { deductOrder } = useInventory()
  return (
    <OrderQueueProvider onOrderComplete={(order) => deductOrder(order.items)}>
      {children}
    </OrderQueueProvider>
  )
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null)

  function handleLogin(code: string): string | null {
    const employee = findEmployee(code)
    if (!employee) return 'Mã nhân viên không hợp lệ'

    const now = new Date()
    const status = getAttendanceStatus(employee.shiftStart, now)
    setSession({ employee, status, loginTime: now })
    return null
  }

  function handleLogout() {
    setSession(null)
  }

  if (session) {
    return (
      <InventoryProvider>
        <OrderBridge>
          <Dashboard
            employee={session.employee}
            status={session.status}
            loginTime={session.loginTime}
            onLogout={handleLogout}
          />
        </OrderBridge>
      </InventoryProvider>
    )
  }

  return <LoginPage onLogin={handleLogin} />
}
