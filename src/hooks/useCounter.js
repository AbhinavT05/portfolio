import { useState, useEffect } from 'react'

export function useCounter(target, duration = 1800, start = false, decimal = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(decimal ? +(target * ease).toFixed(1) : Math.floor(target * ease))
      if (progress < 1) requestAnimationFrame(step)
      else setCount(target)
    }
    requestAnimationFrame(step)
  }, [start, target, duration, decimal])

  return count
}
