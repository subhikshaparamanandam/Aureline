import { useEffect, useState } from 'react'
import './BrandLogo.css'
import logoSrc from '/assets/logo.png'

let cachedTransparentLogo = null

export default function BrandLogo({ variant = 'light-text', height = '30px', alt = 'AURELINE', className = '' }) {
  const [processedSrc, setProcessedSrc] = useState(cachedTransparentLogo || logoSrc)

  useEffect(() => {
    if (cachedTransparentLogo) return

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = logoSrc
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imgData.data

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]

          const brightness = (r + g + b) / 3
          if (brightness > 210) {
            data[i + 3] = 0
          } else {
            data[i] = 20
            data[i + 1] = 19
            data[i + 2] = 16
            data[i + 3] = Math.min(255, Math.round((255 - brightness) * 1.8))
          }
        }

        ctx.putImageData(imgData, 0, 0)
        const dataUrl = canvas.toDataURL('image/png')
        cachedTransparentLogo = dataUrl
        setProcessedSrc(dataUrl)
      } catch (err) {
        console.error('Logo keying error:', err)
      }
    }
  }, [])

  return (
    <div
      className={`brand-logo-container brand-logo--${variant} ${className}`}
      style={{ '--logo-height': height }}
      role="img"
      aria-label={alt}
    >
      <img
        src={processedSrc}
        alt=""
        className="brand-logo-img"
        loading="eager"
      />
    </div>
  )
}

