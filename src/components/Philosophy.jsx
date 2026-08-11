import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import philosophySrc from '/assets/philosophy.png'
import './Philosophy.css'

gsap.registerPlugin(ScrollTrigger)

export default function Philosophy() {
  const sectionRef = useRef(null)
  const textColRef = useRef(null)
  const eyebrowRef = useRef(null)
  const ruleRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const line3Ref = useRef(null)
  const p1Ref = useRef(null)
  const p2Ref = useRef(null)
  const p3Ref = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const textEls = [
      eyebrowRef.current,
      line1Ref.current,
      line2Ref.current,
      line3Ref.current,
      p1Ref.current,
      p2Ref.current,
      p3Ref.current,
    ]

    if (prefersReduced) {
      gsap.set(textEls, { opacity: 1, y: 0 })
      gsap.set(ruleRef.current, { scaleX: 1, opacity: 1 })
      return
    }

    const ctx = gsap.context(() => {
      // 1. Eyebrow reveal
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textColRef.current,
            start: 'top 80%',
          },
        }
      )

      // 2. Gold divider line reveal
      gsap.fromTo(
        ruleRef.current,
        { scaleX: 0, opacity: 0 },
        {
          scaleX: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textColRef.current,
            start: 'top 80%',
          },
        }
      )

      // 3. Heading lines reveal (staggered)
      gsap.fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: textColRef.current,
            start: 'top 80%',
          },
        }
      )

      // 4. Supporting paragraph lines reveal (staggered)
      gsap.fromTo(
        [p1Ref.current, p2Ref.current, p3Ref.current],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: p1Ref.current,
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="philosophy" id="philosophy" aria-labelledby="philosophy-heading">
      <div className="philosophy__inner container">

        {/* Static Botanical Image Column */}
        <div className="philosophy__image-col">
          <div className="philosophy__image-wrap">
            <img
              src={philosophySrc}
              alt="Aureline botanical detail"
              className="philosophy__video"
              loading="lazy"
            />
          </div>
        </div>

        {/* Text Column */}
        <div ref={textColRef} className="philosophy__text-col">
          <span ref={eyebrowRef} className="eyebrow philosophy__eyebrow">Philosophy</span>
          <div ref={ruleRef} className="philosophy__rule" aria-hidden="true" />
          
          <h2 id="philosophy-heading" className="philosophy__heading">
            <span ref={line1Ref} className="philosophy__heading-line">We begin</span>
            <span ref={line2Ref} className="philosophy__heading-line">with the</span>
            <span ref={line3Ref} className="philosophy__heading-line philosophy__heading-line--italic">botanical.</span>
          </h2>

          <div className="philosophy__body">
            <p ref={p1Ref} className="philosophy__paragraph">
              Every AURELINE fragrance begins with a single botanical.
            </p>
            <p ref={p2Ref} className="philosophy__paragraph philosophy__paragraph--spaced">
              We source slowly.<br />
              We allow time for character to emerge.<br />
              We distill only what is essential.
            </p>
            <p ref={p3Ref} className="philosophy__paragraph philosophy__paragraph--spaced">
              The result is fragrance with restraint.<br />
              Nothing added for noise.<br />
              Nothing taken away from nature.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}





