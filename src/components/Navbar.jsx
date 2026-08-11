import { useEffect, useRef, useState } from 'react'
import BrandLogo from './BrandLogo'
import './Navbar.css'

const links = [
  { label: 'COLLECTION', href: '#collection', mobileLabel: 'COLLECTION' },
  { label: 'CRAFT', href: '#craft', mobileLabel: 'CRAFT' },
  { label: 'ATELIER', href: '#atelier', mobileLabel: 'THE ATELIER' },
]

export default function Navbar() {
  const [isHero, setIsHero] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsHero(scrollY < 40)

      const sections = ['collection', 'craft', 'atelier']
      let currentSection = ''
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.2) {
            currentSection = sectionId
            break
          }
        }
      }
      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('body--lock')
      if (window.lenis) window.lenis.stop()
    } else {
      document.body.classList.remove('body--lock')
      if (window.lenis) window.lenis.start()
    }
    return () => {
      document.body.classList.remove('body--lock')
      if (window.lenis) window.lenis.start()
    }
  }, [menuOpen])

  const handleNavLink = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    
    if (href === '#hero') {
      if (window.lenis) {
        window.lenis.scrollTo(0)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const target = document.querySelector(href)
    if (target) {
      if (window.lenis) {
        window.lenis.scrollTo(target)
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`navbar ${isHero ? 'navbar--hero' : 'navbar--scrolled'} ${menuOpen ? 'navbar--open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="navbar__inner">
          {/* Logo */}
          <a href="#" className="navbar__logo" aria-label="AURELINE — Home" onClick={(e) => handleNavLink(e, '#hero')}>
            <BrandLogo
              variant="light-text"
              height="18px"
              alt="AURELINE"
            />
          </a>

          {/* Desktop Navigation Links */}
          <ul className="navbar__links" role="list">
            {links.map((link) => {
              const isActive = activeSection === link.href.substring(1)
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`navbar__link${isActive ? ' navbar__link--active' : ''}`}
                    onClick={(e) => handleNavLink(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Mobile Toggle Button */}
          <button
            className={`navbar__mobile-toggle${menuOpen ? ' is-active' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            data-cursor="hover"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`navbar__mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        <ul className="navbar__mobile-links" role="list">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="navbar__mobile-link"
                onClick={(e) => handleNavLink(e, link.href)}
                tabIndex={menuOpen ? 0 : -1}
              >
                {link.mobileLabel}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}





