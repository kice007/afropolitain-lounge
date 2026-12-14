import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { About, Experience, Occasions } from './sections/About'
import { Cta, Faq, Footer } from './sections/Closing'
import Hero, { Bandeau, StickyNav } from './sections/Hero'
import { Selection } from './sections/Selection'
import { Avis, Citation, Events } from './sections/Social'
import MobileApp from './mobile/MobileApp'
import { useIsMobile } from './ui'

export default function App() {
  const mobile = useIsMobile()
  // défilement doux (Lenis) ; coupé si l'utilisateur réduit les animations
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
    ;(window as unknown as { lenis: Lenis }).lenis = lenis
    return () => lenis.destroy()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {mobile ? (
        <MobileApp />
      ) : (
        <>
          <StickyNav />
          <main>
            <Hero />
            <Bandeau />
            <About />
            <Occasions />
            <Experience />
            <Selection />
            <Citation />
            <Avis />
            <Events />
            <Faq />
            <Cta />
          </main>
          <Footer />
        </>
      )}
    </MotionConfig>
  )
}
