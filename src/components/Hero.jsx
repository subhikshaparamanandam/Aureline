import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import heroSrc from '/assets/hero.png'
import heroVideoSrc from '/assets/media/Animate_still_flower_image_202608092210.mp4'
import './Hero.css'

export default function Hero() {
  const sectionRef = useRef(null)
  const mediaRef = useRef(null)
  const textRef = useRef(null)
  const metaRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set([textRef.current, metaRef.current], { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      // Hero media slow scale in
      gsap.fromTo(
        mediaRef.current,
        { scale: 1.06 },
        { scale: 1, duration: 2.2, ease: 'power2.out', delay: 0.2 }
      )

      // Text reveal
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.5 }
      )

      gsap.fromTo(
        metaRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.8 }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="hero" id="hero" aria-label="Hero">
      {/* Background Media */}
      <div className="hero__image-wrap">
        <video
          ref={mediaRef}
          src={heroVideoSrc}
          poster={heroSrc}
          autoPlay
          loop
          muted
          playsInline
          className="hero__image hero__video"
          aria-hidden="true"
        />
        <div className="hero__overlay" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="hero__content container">
        <div ref={textRef} className="hero__text">
          <span className="eyebrow hero__eyebrow">Botanical Fragrance · Small Batch · Hand Crafted</span>
          <h1 className="hero__title">AURELINE</h1>
          <p className="hero__tagline">Scent, distilled to its essence.</p>
        </div>
        <div ref={metaRef} className="hero__scroll-indicator" aria-hidden="true">
          <span className="hero__scroll-line" />
          <span className="hero__scroll-text">Scroll</span>
        </div>
      </div>
    </section>
  )
}
