import { useState } from 'react'
import './ProductCard.css'

export default function ProductCard({ product, index, onSelect }) {
  const [hovered, setHovered] = useState(false)

  const handleClick = () => {
    if (onSelect) onSelect(product)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (onSelect) onSelect(product)
    }
  }

  return (
    <article
      className={`product-card ${index % 2 !== 0 ? 'product-card--offset' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.name}`}
      data-cursor="hover"
    >
      {/* Clean Image Container */}
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.alt}
          className={`product-card__image${hovered ? ' is-hovered' : ''}`}
          loading="lazy"
        />
      </div>

      {/* Info Below Image */}
      <div className="product-card__info">
        <span className="product-card__number eyebrow">{product.number}</span>
        <div className="product-card__title-row">
          <h3 className="product-card__name">
            {product.name}
            <span className="product-card__arrow" aria-hidden="true"> →</span>
          </h3>
          <span className="product-card__price">{product.price}</span>
        </div>
        <p className="product-card__notes">{product.notes}</p>
      </div>
    </article>
  )
}
