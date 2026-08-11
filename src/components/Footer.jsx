import BrandLogo from './BrandLogo'
import './Footer.css'

const links = [
  { label: 'Collection', href: '#collection' },
  { label: 'Craft', href: '#craft' },
  { label: 'The Atelier', href: '#atelier' },
  { label: 'Instagram', href: '#', external: true },
  { label: 'Contact', href: '#' },
]

export default function Footer() {
  const handleLink = (e, href) => {
    if (href.startsWith('#') && href !== '#') {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <BrandLogo
              variant="light-text"
              height="15px"
              className="footer__logo"
              alt="AURELINE"
            />
            <p className="footer__tagline">Scent, distilled to its essence.</p>
          </div>

          {/* Links */}
          <nav className="footer__nav" aria-label="Footer navigation">
            <ul role="list">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer__link"
                    onClick={(e) => handleLink(e, link.href)}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <div className="footer__rule" aria-hidden="true" />
          <div className="footer__meta">
            <span className="footer__copy">&copy; 2026 AURELINE</span>
            <span className="footer__legal">
              Botanical Fragrance · Small Batch · Hand Crafted
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
