import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot  = useRef(null)
  const ring = useRef(null)
  const pos  = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dot.current) {
        dot.current.style.left  = `${e.clientX - 3}px`
        dot.current.style.top   = `${e.clientY - 3}px`
      }
    }
    const animate = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12
      if (ring.current) {
        ring.current.style.left = `${ringPos.current.x - 16}px`
        ring.current.style.top  = `${ringPos.current.y - 16}px`
      }
      requestAnimationFrame(animate)
    }
    const onEnter = () => { if (ring.current) { ring.current.style.width = '48px'; ring.current.style.height = '48px'; ring.current.style.opacity = '0.5' } }
    const onLeave = () => { if (ring.current) { ring.current.style.width = '32px'; ring.current.style.height = '32px'; ring.current.style.opacity = '1' } }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    const raf = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
