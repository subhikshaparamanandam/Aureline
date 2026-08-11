import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ingredientSrc from '/assets/ingredient iris.png'
import './IngredientSpotlight.css'

gsap.registerPlugin(ScrollTrigger)

export default function IngredientSpotlight() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)
  const metaRef = useRef(null)
  const eyebrowRef = useRef(null)
  const ruleRef = useRef(null)
  const titleRef = useRef(null)
  const p1Ref = useRef(null)
  const p2Ref = useRef(null)
  const p3Ref = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(
        [imgRef.current, metaRef.current, eyebrowRef.current, titleRef.current, p1Ref.current, p2Ref.current, p3Ref.current],
        { opacity: 1, y: 0, scale: 1 }
      )
      gsap.set(ruleRef.current, { opacity: 1, scaleX: 1 })
      return
    }

    const ctx = gsap.context(() => {
      // Coordinated timeline triggered when section enters viewport (~25% in view)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })

      // 1. Iris Image Cinematic Reveal (scale 1.04 -> 1.0, opacity 0.85 -> 1.0)
      tl.fromTo(
        imgRef.current,
        { scale: 1.04, opacity: 0.85 },
        { scale: 1.0, opacity: 1.0, duration: 1.6, ease: 'power2.out' },
        0
      )

      // 2. Eyebrow "THE BOTANICAL" (opacity 0 -> 1, y: 10 -> 0)
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        0.1
      )

      // 3. Gold Horizontal Rule (scaleX 0 -> 1)
      tl.fromTo(
        ruleRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
        0.25
      )

      // 4. Main Title "IRIS" (opacity 0 -> 1, y: 20 -> 0)
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        0.35
      )

      // 5. Body Text Paragraphs (opacity 0 -> 1, y: 10 -> 0, staggered)
      tl.fromTo(
        [p1Ref.current, p2Ref.current, p3Ref.current],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15 },
        0.55
      )

      // 6. Image Metadata (Botanical / Form / In)
      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        0.65
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="ingredient" aria-labelledby="ingredient-heading">
      <div className="ingredient__inner container">

        {/* Image */}
        <div className="ingredient__image-col">
          <div className="ingredient__image-wrap">
            <img
              ref={imgRef}
              src={ingredientSrc}
              alt="Iris pallida — the botanical heart of SÉRAINE"
              className="ingredient__image"
              loading="lazy"
            />
          </div>
          {/* Metadata */}
          <dl ref={metaRef} className="ingredient__meta">
            <div>
              <dt className="eyebrow ingredient__meta-label">Botanical</dt>
              <dd className="ingredient__meta-value">Iris Pallida</dd>
            </div>
            <div>
              <dt className="eyebrow ingredient__meta-label">Form</dt>
              <dd className="ingredient__meta-value">Aged Root</dd>
            </div>
            <div>
              <dt className="eyebrow ingredient__meta-label">In</dt>
              <dd className="ingredient__meta-value">SÉRAINE</dd>
            </div>
          </dl>
        </div>

        {/* Text */}
        <div className="ingredient__text-col">
          <span ref={eyebrowRef} className="eyebrow ingredient__eyebrow">The Botanical</span>
          <div ref={ruleRef} className="ingredient__rule" aria-hidden="true" />
          <h2 ref={titleRef} id="ingredient-heading" className="ingredient__title">
            IRIS
          </h2>
          <div className="ingredient__body">
            <p ref={p1Ref} className="ingredient__line">
              Delicate in appearance.<br />
              Patient in character.
            </p>
            <p ref={p2Ref} className="ingredient__line">
              Iris reveals itself slowly.<br />
              Its roots are aged before distillation,<br />
              allowing a quiet powdery depth to emerge.
            </p>
            <p ref={p3Ref} className="ingredient__line">
              In SÉRAINE, it becomes the heart<br />
              of the composition.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
