import { useState, useMemo } from 'react'
import type { Employee } from '../data/credentials'
import { getDeptPrefix } from '../data/credentials'
import { getNavItems } from '../data/navigation'
import { useOrderQueue } from '../context/OrderQueueContext'
import Sidebar from './Sidebar'
import GreetingCard from './GreetingCard'
import POSScreen from './POSScreen'
import BaristaKDS from './BaristaKDS'
import DeliveryPanel from './DeliveryPanel'
import InventoryPanel from './InventoryPanel'

interface DashboardProps {
  employee: Employee
  status: string
  loginTime: Date
  onLogout: () => void
}

export default function Dashboard({ employee, status, loginTime, onLogout }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const prefix = getDeptPrefix(employee.code)
  const defaultView = prefix === '20' ? 'pending' : prefix === '22' ? 'delivery' : 'home'
  const [activeView, setActiveView] = useState(defaultView)

  const navItems = getNavItems(prefix)
  const isDesktop = prefix === '21'
  const activeLabel = navItems.find((n) => n.id === activeView)?.label ?? ''

  const { queue } = useOrderQueue()
  const completedCount = useMemo(
    () => queue.filter((o) => o.status >= 3).length,
    [queue],
  )

  return (
    <div className={`min-h-screen flex flex-col ${isDesktop ? 'desktop-layout' : 'mobile-layout'}`}>
      {/* Sidebar */}
      <Sidebar
        items={navItems}
        activeId={activeView}
        onNavigate={setActiveView}
        onLogout={onLogout}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        employeeName={employee.name}
        department={employee.department}
      />

      {/* Top header bar */}
      <header className="sticky top-0 z-30 bg-cam shadow-md">
        <div className={`flex items-center gap-3 px-4 py-3 ${isDesktop ? 'max-w-7xl mx-auto' : ''}`}>
          <button
            onClick={() => setSidebarOpen(true)}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex-1 min-w-0">
            <h1 className="text-white font-bold text-base truncate">Tiny Staff-Sync</h1>
            <p className="text-white/70 text-xs truncate">{employee.name} — {employee.department}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline px-2 py-1 rounded-lg bg-white/15 text-white/80 text-xs">
              {employee.shift}
            </span>
            <button
              onClick={onLogout}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer"
              title="Đăng xuất"
            >
              <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className={`flex-1 ${isDesktop ? 'max-w-7xl w-full mx-auto px-6 py-6' : 'px-4 py-4'}`}>
        {activeView === 'home' ? (
          <GreetingCard
            employee={employee}
            status={status}
            loginTime={loginTime}
            isDesktop={isDesktop}
          />
        ) : activeView === 'pos' ? (
          <POSScreen employeeCode={employee.code} />
        ) : activeView === 'pending' ? (
          <BaristaKDS baristaCode={employee.code} initialTab="active" />
        ) : activeView === 'done' ? (
          <BaristaKDS baristaCode={employee.code} initialTab="done" />
        ) : activeView === 'delivery' ? (
          <DeliveryPanel />
        ) : activeView === 'kho' ? (
          <InventoryPanel isDesktop={isDesktop} />
        ) : (
          <PlaceholderView label={activeLabel} />
        )}
      </main>

      {/* Shift counter */}
      <div className={`bg-be-dark/50 border-t border-be-dark px-4 py-1.5 ${isDesktop ? 'max-w-7xl w-full mx-auto' : ''}`}>
        <p className="text-[10px] text-text-light text-center">
          Tổng lượng đơn hàng đã hoàn thành trong ca: <span className="font-bold text-cam">{completedCount}</span> đơn
        </p>
      </div>

      {/* Bottom bar — mobile only */}
      {!isDesktop && (
        <nav className="sticky bottom-0 z-30 bg-be-card border-t-2 border-be-dark">
          <div className="flex">
            {navItems.map((item) => {
              const isActive = item.id === activeView
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`
                    flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium
                    transition-colors cursor-pointer
                    ${isActive ? 'text-cam' : 'text-text-light'}
                  `}
                >
                  <div className={`w-1.5 h-1.5 rounded-full mb-0.5 transition-colors ${isActive ? 'bg-cam' : 'bg-transparent'}`} />
                  <span className="truncate max-w-[72px]">{item.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      )}
    </div>
  )
}

function PlaceholderView({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="bg-be-card rounded-2xl shadow-sm p-8 text-center max-w-sm w-full">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-cam-light mb-4">
          <svg className="w-7 h-7 text-cam" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h2 className="text-lg font-bold text-text mb-1">{label}</h2>
        <p className="text-sm text-text-light">Chức năng sẽ được cập nhật ở bước tiếp theo</p>
      </div>
    </div>
  )
}
