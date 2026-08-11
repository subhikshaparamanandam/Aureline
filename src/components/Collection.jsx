import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import { products } from '../data/products'
import './Collection.css'

gsap.registerPlugin(ScrollTrigger)

export default function Collection() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(headingRef.current, { opacity: 1, y: 0 })
      const cards = gridRef.current?.querySelectorAll('.product-card')
      if (cards?.length) {
        gsap.set(cards, { opacity: 1, y: 0 })
        cards.forEach((card) => {
          const infoEls = card.querySelectorAll('.product-card__number, .product-card__title-row, .product-card__notes')
          gsap.set(infoEls, { opacity: 1, y: 0 })
        })
      }
      return
    }

    const ctx = gsap.context(() => {
      // 1. Collection Header Reveal
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
        }
      )

      // 2. Product Cards Entrance + Internal Text Micro-Stagger
      const cards = gridRef.current?.querySelectorAll('.product-card')
      if (cards?.length) {
        cards.forEach((card, index) => {
          const delay = index * 0.12 // Card stagger timing (0ms, 120ms, 240ms...)

          const cardTl = gsap.timeline({
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
            },
          })

          // Card entrance (y: 24px)
          cardTl.fromTo(
            card,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              delay: delay,
              ease: 'power3.out',
            },
            0
          )

          // Info elements micro-stagger inside card (y: 10px)
          const infoEls = card.querySelectorAll(
            '.product-card__number, .product-card__title-row, .product-card__notes'
          )
          if (infoEls.length) {
            cardTl.fromTo(
              infoEls,
              { opacity: 0, y: 10 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.08,
                ease: 'power3.out',
              },
              delay + 0.15
            )
          }
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="collection" id="collection" aria-labelledby="collection-heading">
      <div className="container">

        {/* Header */}
        <div ref={headingRef} className="collection__header">
          <span className="eyebrow">The Collection</span>
          <div className="gold-rule" style={{ marginTop: '1rem', marginBottom: '1.5rem' }} aria-hidden="true" />
          <h2 id="collection-heading" className="collection__title">
            Six expressions of<br />
            <em>botanical character.</em>
          </h2>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="collection__grid">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onSelect={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>

      </div>

      {/* Product Detail Modal Overlay */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  )
}
