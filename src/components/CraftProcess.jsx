import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CraftProcess.css'

gsap.registerPlugin(ScrollTrigger)

const stages = [
  {
    number: '01',
    title: 'Sourcing',
    body: 'Rare botanicals are selected at the point of their greatest expression.',
    image: '/assets/craft sourcing.png',
    alt: 'Botanical sourcing — rare plant material being carefully selected',
  },
  {
    number: '02',
    title: 'Aging',
    body: 'Time deepens the material before it ever becomes fragrance.',
    image: '/assets/craft aging.png',
    alt: 'Aging process — botanical material maturing over time',
  },
  {
    number: '03',
    title: 'Distillation',
    body: 'Heat, pressure and patience draw the essential character from the botanical.',
    image: '/assets/craft distillation.png',
    alt: 'Distillation — extracting essential oils from botanical material',
  },
  {
    number: '04',
    title: 'Bottling',
    body: 'Each bottle is finished by hand, one at a time.',
    image: '/assets/craft bottling.png',
    alt: 'Hand bottling — each AURELINE fragrance bottle finished individually',
  },
]

export default function CraftProcess() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const imagesRef = useRef([])
  const stageTextsRef = useRef([])
  const indicatorsRef = useRef([])
  const activeRef = useRef(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth <= 1024

    if (prefersReduced) {
      imagesRef.current.forEach((img) => { if (img) gsap.set(img, { opacity: 1, scale: 1, zIndex: 1 }) })
      stageTextsRef.current.forEach((t) => { if (t) gsap.set(t, { opacity: 1, y: 0 }) })
      return
    }

    const ctx = gsap.context(() => {
      if (!isMobile) {
        // Initialize desktop states: Image 0 visible, rest hidden stacked on top
        imagesRef.current.forEach((img, i) => {
          if (!img) return
          gsap.set(img, { opacity: i === 0 ? 1 : 0, zIndex: i + 1 })
        })
        stageTextsRef.current.forEach((t, i) => {
          if (!t) return
          gsap.set(t, { opacity: i === 0 ? 1 : 0, y: 0 })
        })
        indicatorsRef.current.forEach((ind, i) => {
          if (!ind) return
          if (i === 0) ind.classList.add('is-active')
          else ind.classList.remove('is-active')
        })

        // Ultra-smooth filmic scrollytelling crossfade for Craft Process
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=300%',
            pin: true,
            pinSpacing: true,
            scrub: 1.5,
            onUpdate: (self) => {
              const progress = self.progress
              const newIndex = Math.min(
                Math.floor(progress * stages.length),
                stages.length - 1
              )
              if (newIndex !== activeRef.current) {
                activeRef.current = newIndex
                indicatorsRef.current.forEach((ind, i) => {
                  if (!ind) return
                  if (i === newIndex) ind.classList.add('is-active')
                  else ind.classList.remove('is-active')
                })
              }
            },
            onRefresh: () => {
              if (window.lenis) window.lenis.resize()
            },
          },
        })

        // Ultra-slow, seamless luxury fragrance film crossfades
        // Each layer fades in over the underlying image with zero shift or zoom
        for (let i = 1; i < stages.length; i++) {
          const startTime = (i - 1) * 1.0 + 0.25
          const duration = 0.85

          // Next image dissolves gently on top of the active background image
          tl.to(
            imagesRef.current[i],
            { opacity: 1, duration: duration, ease: 'sine.inOut' },
            startTime
          )

          // Previous text stage dissolves out smoothly in place (no movement)
          tl.to(
            stageTextsRef.current[i - 1],
            { opacity: 0, duration: duration * 0.6, ease: 'sine.inOut' },
            startTime
          )

          // Next text stage dissolves in smoothly in place (no movement)
          tl.to(
            stageTextsRef.current[i],
            { opacity: 1, duration: duration * 0.6, ease: 'sine.inOut' },
            startTime + duration * 0.35
          )
        }
      } else {
        imagesRef.current.forEach((img) => {
          if (img) gsap.set(img, { opacity: 1, scale: 1, zIndex: 1 })
        })
        stageTextsRef.current.forEach((t) => {
          if (t) gsap.set(t, { opacity: 1, y: 0 })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="craft section--dark" id="craft" aria-labelledby="craft-heading">
      {/* Desktop Pinned Scene */}
      <div ref={pinRef} className="craft__pin">
        <div className="craft__inner container">

          {/* Left: Text Panel */}
          <div className="craft__text-panel">
            <div className="craft__header">
              <span className="eyebrow craft__eyebrow">The Craft</span>
              <div className="craft__rule" aria-hidden="true" />
              <h2 id="craft-heading" className="craft__title">
                Nature gives<br />
                the material.<br />
                <em>Time gives it<br />character.</em>
              </h2>
            </div>

            {/* Stage texts */}
            <div className="craft__stages">
              {stages.map((stage, i) => (
                <div
                  key={stage.number}
                  ref={(el) => (stageTextsRef.current[i] = el)}
                  className="craft__stage"
                  aria-current={i === 0 ? 'true' : 'false'}
                >
                  <span className="craft__stage-num eyebrow">{stage.number} — {stage.title.toUpperCase()}</span>
                  <p className="craft__stage-body">{stage.body}</p>
                </div>
              ))}
            </div>

            {/* Indicators */}
            <div className="craft__indicators" aria-hidden="true">
              {stages.map((stage, i) => (
                <span
                  key={i}
                  ref={(el) => (indicatorsRef.current[i] = el)}
                  className="craft__indicator"
                  title={stage.title}
                />
              ))}
            </div>
          </div>

          {/* Right: Image Panel */}
          <div className="craft__image-panel">
            {stages.map((stage, i) => (
              <div
                key={stage.number}
                ref={(el) => (imagesRef.current[i] = el)}
                className="craft__image-wrap"
                style={{ position: 'absolute', inset: 0 }}
              >
                <img
                  src={stage.image}
                  alt={stage.alt}
                  className="craft__image"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Mobile: Stacked Stages */}
      <div className="craft__mobile">
        <div className="container">
          <div className="craft__mobile-header">
            <span className="eyebrow craft__eyebrow">The Craft</span>
            <div className="craft__rule" />
            <h2 className="craft__title">
              Nature gives the material.<br />
              <em>Time gives it character.</em>
            </h2>
            <p className="craft__subtitle">Craft gives it form.</p>
          </div>

          {stages.map((stage) => (
            <div key={stage.number} className="craft__mobile-stage">
              <div className="craft__mobile-image-wrap">
                <img src={stage.image} alt={stage.alt} className="craft__image" loading="lazy" />
              </div>
              <div className="craft__mobile-info">
                <span className="eyebrow craft__eyebrow">{stage.number} — {stage.title.toUpperCase()}</span>
                <p className="craft__stage-body craft__stage-body--mobile">{stage.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

