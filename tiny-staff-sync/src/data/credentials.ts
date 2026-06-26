export interface Employee {
  code: string
  name: string
  department: string
  shift: string
  shiftStart: string
  shiftEnd: string
}

const DEPARTMENT_PREFIX: Record<string, string> = {
  '20': 'Pha chế',
  '21': 'Order',
  '22': 'Chuẩn bị',
}

function getDepartment(code: string): string {
  const prefix = code.substring(0, 2)
  return DEPARTMENT_PREFIX[prefix] ?? 'Không xác định'
}

interface RawEmployee {
  code: string
  name: string
  shift: string
  shiftStart: string
  shiftEnd: string
}

const RAW_EMPLOYEES: RawEmployee[] = [
  // Ca Sáng (07:30 - 12:30)
  { code: '202101', name: 'Trần Văn B',    shift: 'Ca Sáng',  shiftStart: '07:30', shiftEnd: '12:30' },
  { code: '203102', name: 'Nguyễn Văn A',  shift: 'Ca Sáng',  shiftStart: '07:30', shiftEnd: '12:30' },
  { code: '204103', name: 'Lê Văn C',      shift: 'Ca Sáng',  shiftStart: '07:30', shiftEnd: '12:30' },
  { code: '213102', name: 'Lò Văn D',      shift: 'Ca Sáng',  shiftStart: '07:30', shiftEnd: '12:30' },
  { code: '222104', name: 'Mai Văn E',     shift: 'Ca Sáng',  shiftStart: '07:30', shiftEnd: '12:30' },
  { code: '223102', name: 'Đoàn Văn F',   shift: 'Ca Sáng',  shiftStart: '07:30', shiftEnd: '12:30' },

  // Ca Chiều (12:30 - 17:30)
  { code: '205104', name: 'Phạm Minh Hoàng',    shift: 'Ca Chiều', shiftStart: '12:30', shiftEnd: '17:30' },
  { code: '206105', name: 'Nguyễn Bích Phương',  shift: 'Ca Chiều', shiftStart: '12:30', shiftEnd: '17:30' },
  { code: '201106', name: 'Đỗ Gia Bảo',          shift: 'Ca Chiều', shiftStart: '12:30', shiftEnd: '17:30' },
  { code: '214103', name: 'Nguyễn Hoài An',      shift: 'Ca Chiều', shiftStart: '12:30', shiftEnd: '17:30' },
  { code: '224105', name: 'Ngô Quốc Khánh',     shift: 'Ca Chiều', shiftStart: '12:30', shiftEnd: '17:30' },
  { code: '225106', name: 'Trịnh Thu Thảo',     shift: 'Ca Chiều', shiftStart: '12:30', shiftEnd: '17:30' },

  // Ca Tối (17:30 - 23:00)
  { code: '208107', name: 'Vũ Hoàng Long',     shift: 'Ca Tối',  shiftStart: '17:30', shiftEnd: '23:00' },
  { code: '209108', name: 'Bùi Thị Tuyết',     shift: 'Ca Tối',  shiftStart: '17:30', shiftEnd: '23:00' },
  { code: '210109', name: 'Cao Tiến Đạt',       shift: 'Ca Tối',  shiftStart: '17:30', shiftEnd: '23:00' },
  { code: '215104', name: 'Đặng Minh Thư',      shift: 'Ca Tối',  shiftStart: '17:30', shiftEnd: '23:00' },
  { code: '226107', name: 'Hoàng Trọng Kiên',  shift: 'Ca Tối',  shiftStart: '17:30', shiftEnd: '23:00' },
  { code: '227108', name: 'Phùng Mỹ Linh',     shift: 'Ca Tối',  shiftStart: '17:30', shiftEnd: '23:00' },
]

const EMPLOYEES: Employee[] = RAW_EMPLOYEES.map((e) => ({
  ...e,
  department: getDepartment(e.code),
}))

export type DeptPrefix = '20' | '21' | '22'

export function getDeptPrefix(code: string): DeptPrefix {
  return code.substring(0, 2) as DeptPrefix
}

export function findEmployee(code: string): Employee | undefined {
  return EMPLOYEES.find((e) => e.code === code)
}

export function getAttendanceStatus(shiftStart: string, loginTime: Date): string {
  const [h, m] = shiftStart.split(':').map(Number)
  const shiftDate = new Date(loginTime)
  shiftDate.setHours(h, m, 0, 0)

  const diffMs = loginTime.getTime() - shiftDate.getTime()
  const diffMinutes = Math.floor(diffMs / 60000)

  if (diffMinutes <= 0) return 'Đúng giờ'
  return `Muộn ${diffMinutes} phút`
}
