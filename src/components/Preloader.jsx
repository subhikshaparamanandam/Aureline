import { useEffect, useRef } from 'react'
import BrandLogo from './BrandLogo'
import './Preloader.css'

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      onComplete()
      return
    }

    const el = preloaderRef.current
    const line = lineRef.current
    if (!el) return

    // Sequence: logo fades in → line draws → fade out
    const timer1 = setTimeout(() => {
      if (line) line.style.transform = 'scaleX(1)'
    }, 400)

    const timer2 = setTimeout(() => {
      if (el) {
        el.style.opacity = '0'
        el.style.pointerEvents = 'none'
      }
    }, 1100)

    const timer3 = setTimeout(() => {
      onComplete()
    }, 1500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [onComplete])

  return (
    <div ref={preloaderRef} className="preloader" role="status" aria-label="Loading AURELINE">
      <div className="preloader__inner">
        <BrandLogo
          variant="light-monogram"
          height="120px"
          className="preloader__logo"
          alt="AURELINE Logo"
        />
        <div ref={lineRef} className="preloader__line" aria-hidden="true" />
      </div>
    </div>
  )
}
