import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Newsletter.css'

gsap.registerPlugin(ScrollTrigger)

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const sectionRef = useRef(null)
  const markerRef = useRef(null)
  const eyebrowRef = useRef(null)
  const titleRef = useRef(null)
  const copyRef = useRef(null)
  const formRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(
        [markerRef.current, eyebrowRef.current, titleRef.current, copyRef.current, formRef.current],
        { opacity: 1, y: 0 }
      )
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })

      // 1. Marker "N° 04 / ATELIER"
      tl.fromTo(
        markerRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        0
      )

      // 2. "JOIN THE" eyebrow
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        0.15
      )

      // 3. "Atelier List" headline
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
        0.25
      )

      // 4. Right column copy block
      tl.fromTo(
        copyRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        0.4
      )

      // 5. Form & Underline
      tl.fromTo(
        formRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        0.55
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section
      ref={sectionRef}
      className="newsletter section--dark"
      id="atelier"
      aria-labelledby="newsletter-heading"
    >
      <div className="container newsletter__container">
        
        {/* Editorial Section Marker */}
        <div ref={markerRef} className="newsletter__marker">
          <span className="eyebrow eyebrow-dark">N° 04</span>
          <span className="newsletter__marker-sep">/</span>
          <span className="eyebrow">ATELIER</span>
        </div>

        {/* Asymmetric 2-Column Grid */}
        <div className="newsletter__grid">
          
          {/* Left Column: Dominant Editorial Headline */}
          <div className="newsletter__left">
            <span ref={eyebrowRef} className="eyebrow newsletter__eyebrow">JOIN THE</span>
            <h2 id="newsletter-heading" ref={titleRef} className="newsletter__title">
              Atelier List
            </h2>
          </div>

          {/* Right Column: Invitation Copy & Refined Form */}
          <div className="newsletter__right">
            
            {/* Subtle Botanical SVG Accent */}
            <svg
              className="newsletter__botanical-accent"
              viewBox="0 0 200 200"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              aria-hidden="true"
            >
              <path d="M100 180 C 100 120, 140 80, 170 30" />
              <path d="M100 140 C 120 120, 150 110, 165 95" />
              <path d="M100 100 C 80 80, 50 70, 35 55" />
              <path d="M100 160 C 80 145, 60 135, 45 125" />
            </svg>

            {/* Microcopy Block */}
            <div ref={copyRef} className="newsletter__copy-block">
              <p className="newsletter__tagline">Notes from the atelier.</p>
              <p className="newsletter__subcopy">
                New compositions, private releases, and the stories behind them.
              </p>
            </div>

            {/* Form / Success State */}
            <div ref={formRef}>
              {submitted ? (
                <div className="newsletter__success" role="status">
                  <span className="newsletter__success-mark" aria-hidden="true">—</span>
                  <p>You are on the Atelier List. Welcome to the world behind AURELINE.</p>
                </div>
              ) : (
                <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
                  <div className="newsletter__input-group">
                    <label htmlFor="atelier-email" className="newsletter__label">
                      YOUR EMAIL
                    </label>
                    <div className="newsletter__line-wrap">
                      <input
                        ref={inputRef}
                        id="atelier-email"
                        type="email"
                        className="newsletter__input"
                        placeholder="name@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        aria-required="true"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="newsletter__btn"
                    data-cursor="hover"
                  >
                    <span>ENTER THE ATELIER</span>
                    <span className="newsletter__btn-arrow" aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
