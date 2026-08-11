import { useState, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Collection from './components/Collection'
import CraftProcess from './components/CraftProcess'
import IngredientSpotlight from './components/IngredientSpotlight'
import PressQuotes from './components/PressQuotes'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)

  const initLenis = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
    })

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return lenis
  }, [])

  useEffect(() => {
    if (!loaded) return

    const lenis = initLenis()
    if (lenis) {
      window.lenis = lenis
    }

    // Cleanup
    return () => {
      if (lenis) {
        lenis.destroy()
        window.lenis = null
      }
    }
  }, [loaded, initLenis])

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Preloader */}
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Main App */}
      {loaded && (
        <>
          <Navbar />
          <main id="main-content">
            <Hero />
            <Philosophy />
            <Collection />
            <CraftProcess />
            <IngredientSpotlight />
            <PressQuotes />
            <Newsletter />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}
