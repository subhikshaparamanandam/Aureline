import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './PressQuotes.css'

gsap.registerPlugin(ScrollTrigger)

const quotes = [
  {
    text: 'A fragrance house that understands restraint.',
    source: 'Editorial Notes',
  },
  {
    text: 'Quietly botanical. Exceptionally composed.',
    source: 'Editorial Notes',
  },
  {
    text: 'Craft, distilled into its simplest form.',
    source: 'Editorial Notes',
  },
]

export default function PressQuotes() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const quoteRefs = useRef([])

  // Auto-rotate every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % quotes.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  // Animate quotes on change
  useEffect(() => {
    quoteRefs.current.forEach((el, i) => {
      if (!el) return
      if (i === active) {
        gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      } else {
        gsap.to(el, { opacity: 0, y: -10, duration: 0.5, ease: 'power2.in' })
      }
    })
  }, [active])

  return (
    <section ref={sectionRef} className="press" aria-labelledby="press-heading">
      <div className="container">
        <div className="press__inner">
          <span className="eyebrow press__eyebrow" id="press-heading">Press</span>
          <div className="press__rule" aria-hidden="true" />

          <div className="press__quote-container" aria-live="polite">
            {quotes.map((q, i) => (
              <blockquote
                key={i}
                ref={(el) => (quoteRefs.current[i] = el)}
                className="press__quote"
                style={{ opacity: 0, position: 'absolute', top: 0, left: 0, right: 0 }}
                aria-hidden={i !== active}
              >
                <p className="press__quote-text">&ldquo;{q.text}&rdquo;</p>
                <footer className="press__attribution">
                  <cite>— {q.source}</cite>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Dots */}
          <div className="press__dots" role="tablist" aria-label="Press quotes navigation">
            {quotes.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === active}
                aria-label={`Quote ${i + 1}`}
                className={`press__dot${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                data-cursor="hover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
