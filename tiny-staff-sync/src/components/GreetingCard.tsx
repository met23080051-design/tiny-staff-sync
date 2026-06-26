import type { Employee } from '../data/credentials'

interface GreetingCardProps {
  employee: Employee
  status: string
  loginTime: Date
  isDesktop: boolean
}

export default function GreetingCard({ employee, status, loginTime, isDesktop }: GreetingCardProps) {
  const isLate = status.startsWith('Muộn')
  const timeStr = loginTime.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const dateStr = loginTime.toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  if (isDesktop) {
    return (
      <div className="grid grid-cols-3 gap-6">
        {/* Left: greeting */}
        <div className="col-span-2 bg-be-card rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-cam/10 px-6 py-4 border-b-2 border-be-dark">
            <p className="text-sm text-text-light">{dateStr}</p>
            <h2 className="text-xl font-bold text-text mt-1">
              Chào {employee.name}
            </h2>
          </div>
          <div className="p-6">
            <p className="text-sm text-text-light leading-relaxed">
              {isLate
                ? `Chào ${employee.name} - Bộ phận: ${employee.department} | Ca làm: ${employee.shift} | Trạng thái: ${status}`
                : `Chào ${employee.name} - Bộ phận: ${employee.department} | Ca làm: ${employee.shift} | Trạng thái: Đúng giờ`}
            </p>
          </div>
        </div>

        {/* Right: status card */}
        <div className="bg-be-card rounded-2xl shadow-sm p-6 space-y-4">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cam-light mb-2">
              <span className="text-xl">
                {employee.shift === 'Ca Sáng' ? '☀️' : employee.shift === 'Ca Chiều' ? '🌤️' : '🌙'}
              </span>
            </div>
            <p className="text-xs text-text-light">Chấm công lúc {timeStr}</p>
          </div>
          <div className="space-y-2">
            <InfoRow label="Mã NV" value={employee.code} />
            <InfoRow label="Bộ phận" value={employee.department} />
            <InfoRow label="Ca làm" value={`${employee.shift}`} />
            <InfoRow label="Giờ ca" value={`${employee.shiftStart} - ${employee.shiftEnd}`} />
          </div>
          <div className="text-center pt-2">
            <span
              className={`
                inline-block text-sm font-bold px-4 py-1.5 rounded-lg
                ${isLate ? 'bg-cam/15 text-cam' : 'bg-cam-light text-cam'}
              `}
            >
              {isLate ? `⚠ ${status}` : `✓ ${status}`}
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-be-card rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b-2 border-be-dark">
          <p className="text-xs text-text-light">{dateStr}</p>
        </div>

        <div className="p-5 space-y-4">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cam-light mb-2">
              <span className="text-xl">
                {employee.shift === 'Ca Sáng' ? '☀️' : employee.shift === 'Ca Chiều' ? '🌤️' : '🌙'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-text">
              Chào {employee.name}
            </h2>
            <p className="text-xs text-text-light mt-0.5">
              Chấm công lúc {timeStr}
            </p>
          </div>

          <div className="space-y-2">
            <InfoRow label="Mã nhân viên" value={employee.code} />
            <InfoRow label="Bộ phận" value={employee.department} />
            <InfoRow label="Ca làm" value={`${employee.shift} (${employee.shiftStart} - ${employee.shiftEnd})`} />
            <div className="flex justify-between items-center py-2 px-3 rounded-xl bg-be">
              <span className="text-xs text-text-light">Trạng thái</span>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                  isLate ? 'bg-cam/15 text-cam' : 'bg-cam-light text-cam'
                }`}
              >
                {isLate ? `⚠ ${status}` : `✓ ${status}`}
              </span>
            </div>
          </div>

          <div className="border-t-2 border-be-dark pt-3">
            <p className="text-xs text-text-light text-center leading-relaxed">
              {isLate
                ? `Chào ${employee.name} - Bộ phận: ${employee.department} | Ca làm: ${employee.shift} | Trạng thái: ${status}`
                : `Chào ${employee.name} - Bộ phận: ${employee.department} | Ca làm: ${employee.shift} | Trạng thái: Đúng giờ`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 px-3 rounded-xl bg-be">
      <span className="text-xs text-text-light">{label}</span>
      <span className="text-xs font-semibold text-text">{value}</span>
    </div>
  )
}
