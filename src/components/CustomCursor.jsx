import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [cursorState, setCursorState] = useState('default') // 'default' | 'hover' | 'view'
  const pos = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  useEffect(() => {
    const isMobile = () => window.matchMedia('(max-width: 768px)').matches
    if (isMobile()) return

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const onOver = (e) => {
      const target = e.target
      if (target.closest('[data-cursor="view"]')) {
        setCursorState('view')
      } else if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor="hover"]')
      ) {
        setCursorState('hover')
      } else {
        setCursorState('default')
      }
    }

    const render = () => {
      if (dotRef.current && ringRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`
        ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`
      }
      raf.current = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    raf.current = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className={`cursor-dot cursor-dot--${cursorState}`} aria-hidden="true" />
      <div ref={ringRef} className={`cursor-ring cursor-ring--${cursorState}`} aria-hidden="true">
        {cursorState === 'view' && <span className="cursor-label">VIEW</span>}
      </div>
    </>
  )
}
