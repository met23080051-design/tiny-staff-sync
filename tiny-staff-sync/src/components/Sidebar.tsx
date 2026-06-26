import type { ReactNode } from 'react'
import type { NavItem } from '../data/navigation'

interface SidebarProps {
  items: NavItem[]
  activeId: string
  onNavigate: (id: string) => void
  onLogout: () => void
  open: boolean
  onClose: () => void
  employeeName: string
  department: string
}

const ICON_PATHS: Record<string, ReactNode> = {
  home: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
  ),
  warehouse: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0v10l-8 4m-8-14v10l8 4m0-14v10" />
  ),
  pos: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2m8 10V7m0 0h2a2 2 0 012 2v6a2 2 0 01-2 2h-2" />
  ),
  pending: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
  done: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
  delivery: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
  ),
}

export default function Sidebar({
  items,
  activeId,
  onNavigate,
  onLogout,
  open,
  onClose,
  employeeName,
  department,
}: SidebarProps) {
  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-text/30 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64
          bg-be-card shadow-xl
          transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'}
          flex flex-col
        `}
      >
        {/* Sidebar header */}
        <div className="px-5 py-4 border-b-2 border-be-dark">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-text text-sm">{employeeName}</p>
              <p className="text-xs text-text-light">{department}</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-be transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5 text-text-light" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-3 px-3 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const isActive = item.id === activeId
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id)
                  onClose()
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
                  text-sm font-medium transition-all cursor-pointer text-left
                  ${isActive
                    ? 'bg-cam text-white'
                    : 'text-text hover:bg-be'
                  }
                `}
              >
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  {ICON_PATHS[item.icon]}
                </svg>
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t-2 border-be-dark">
          <button
            onClick={onLogout}
            className="
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
              text-sm font-medium text-cam hover:bg-cam-light
              transition-all cursor-pointer
            "
          >
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Đăng xuất
          </button>
        </div>
      </aside>
    </>
  )
}
