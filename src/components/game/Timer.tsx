import React, { useEffect, useState } from 'react'

interface TimerProps {
  isRunning: boolean
  className?: string
}

const Timer = ({ isRunning, className = '' }: TimerProps) => {
  const [time, setTime] = useState(0)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1)
      }, 1000)
    } else if (!isRunning && time !== 0) {
      clearInterval(interval!)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className={`font-mono text-lg ${className}`}>
      <span className="mr-1">⏱️</span>
      <span>{formatTime(time)}</span>
    </div>
  )
}

export default Timer