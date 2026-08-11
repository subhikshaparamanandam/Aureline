import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './ProductModal.css'

export default function ProductModal({ product, onClose }) {
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)

  // GSAP Reveal Animation
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      // Overlay fade-in
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: 'power2.out' }
      )

      // Image expansion
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 }
      )

      // Staggered text reveal
      const items = contentRef.current?.querySelectorAll('.pm-reveal')
      if (items?.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            delay: 0.2,
          }
        )
      }
    }, overlayRef)

    return () => ctx.revert()
  }, [])

  // Handle keyboard Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Lock body scroll and Lenis smooth scroll while modal is open
  useEffect(() => {
    document.body.classList.add('body--lock')
    if (window.lenis) window.lenis.stop()

    return () => {
      document.body.classList.remove('body--lock')
      if (window.lenis) window.lenis.start()
    }
  }, [])

  if (!product) return null

  return (
    <div
      ref={overlayRef}
      className="product-modal__overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pm-title"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose()
      }}
    >
      <div ref={dialogRef} className="product-modal__dialog">
        {/* Minimal Close Button */}
        <button
          className="product-modal__close"
          onClick={onClose}
          aria-label="Close product details"
          data-cursor="hover"
        >
          CLOSE
        </button>

        {/* Modal Layout Grid */}
        <div className="product-modal__container">
          {/* Left Column: Image */}
          <div className="product-modal__image-column">
            <div className="product-modal__image-wrap">
              <img
                ref={imageRef}
                src={product.image}
                alt={product.alt}
                className="product-modal__image"
              />
            </div>
          </div>

          {/* Right Column: Editorial Product Information */}
          <div ref={contentRef} className="product-modal__info-column">
            <span className="product-modal__number eyebrow pm-reveal">{product.number}</span>
            <h2 id="pm-title" className="product-modal__title pm-reveal">{product.name}</h2>
            
            <div className="product-modal__meta pm-reveal">
              <span className="product-modal__category">{product.category}</span>
              <span className="product-modal__dot">·</span>
              <span className="product-modal__size">{product.size}</span>
            </div>

            <div className="gold-rule pm-reveal" style={{ margin: '1.5rem 0' }} aria-hidden="true" />

            <div className="product-modal__notes-block pm-reveal">
              <span className="eyebrow eyebrow-dark">Key Notes</span>
              <p className="product-modal__notes">{product.notes}</p>
            </div>

            <div className="product-modal__description-block pm-reveal">
              <p className="product-modal__description">{product.description}</p>
            </div>

            <div className="product-modal__price-block pm-reveal">
              <span className="product-modal__price">{product.price}</span>
            </div>

            {/* Visual-only action button */}
            <div className="product-modal__action-block pm-reveal">
              <button
                type="button"
                className="product-modal__action-btn"
                aria-label={`Enquire about ${product.name}`}
                onClick={(e) => e.preventDefault()}
              >
                ENQUIRE ATELIER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
