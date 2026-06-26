import { useState, type FormEvent } from 'react'

interface LoginPageProps {
  onLogin: (code: string) => string | null
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = code.trim()
    if (!trimmed) {
      triggerError('Vui lòng nhập mã nhân viên')
      return
    }
    const err = onLogin(trimmed)
    if (err) triggerError(err)
  }

  function triggerError(msg: string) {
    setError(msg)
    setShaking(true)
    setTimeout(() => setShaking(false), 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div
        className={`
          w-full max-w-sm bg-be-card rounded-2xl shadow-lg p-8
          transition-transform
          ${shaking ? 'animate-shake' : ''}
        `}
      >
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cam-light mb-4">
            <svg
              className="w-8 h-8 text-cam"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 7h2l.5-2h13l.5 2h2M5 7v10a2 2 0 002 2h10a2 2 0 002-2V7M8 7V5a1 1 0 011-1h6a1 1 0 011 1v2"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text">Tiny Staff-Sync</h1>
          <p className="text-sm text-text-light mt-1">Chấm công nhân viên</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="employee-code"
              className="block text-sm font-medium text-text mb-1.5"
            >
              Mã nhân viên
            </label>
            <input
              id="employee-code"
              type="text"
              inputMode="numeric"
              value={code}
              onChange={(e) => {
                setCode(e.target.value)
                if (error) setError('')
              }}
              placeholder="Nhập mã (VD: 202101)"
              autoFocus
              className="
                w-full px-4 py-3 rounded-xl border-2 border-be-dark
                bg-be text-text placeholder-text-light
                outline-none transition-colors
                focus:border-cam focus:bg-be-card
              "
            />
          </div>

          {error && (
            <p className="text-cam text-sm font-medium text-center">{error}</p>
          )}

          <button
            type="submit"
            className="
              w-full py-3 rounded-xl font-semibold text-white
              bg-cam hover:bg-cam-hover active:scale-[0.98]
              transition-all cursor-pointer
            "
          >
            Chấm công
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-text-light mt-6">
          Hệ thống quản lý ca làm việc
        </p>
      </div>
    </div>
  )
}
