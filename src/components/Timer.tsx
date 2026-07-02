import { useState, useEffect, useCallback } from 'react'

interface Props {
  seconds: number // 0 = 不限时
  onTimeout: () => void
  isRunning: boolean
}

export default function Timer({ seconds, onTimeout, isRunning }: Props) {
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    setRemaining(seconds)
  }, [seconds])

  const tick = useCallback(() => {
    setRemaining(prev => {
      if (prev <= 0) return 0
      return prev - 1
    })
  }, [])

  useEffect(() => {
    if (!isRunning || seconds === 0) return
    if (remaining <= 0) {
      onTimeout()
      return
    }
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [isRunning, remaining, seconds, tick, onTimeout])

  if (seconds === 0) return null

  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  const pct = remaining / seconds
  const urgent = remaining < 60

  return (
    <div className="flex items-center gap-2">
      <div className={`text-lg font-mono font-bold ${urgent ? 'text-red-400' : 'text-slate-400'}`}>
        {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </div>
      <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${urgent ? 'bg-red-500' : 'bg-purple-500'}`}
          style={{ width: `${pct * 100}%` }}
        />
      </div>
    </div>
  )
}
