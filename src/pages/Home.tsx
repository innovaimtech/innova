import { useEffect } from 'react'
import ContactSection from '@/components/ContactSection'
import FloatingContactButtons from '@/components/FloatingContactButtons'
import HeroSection from '@/components/HeroSection'
import MissionVisionSection from '@/components/MissionVisionSection'
import ServicesSection from '@/components/ServicesSection'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import TrustSection from '@/components/TrustSection'
import { useTheme } from '@/hooks/useTheme'

export default function Home() {
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (!revealItems.length) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -6% 0px',
      },
    )

    revealItems.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="theme-transition">
      <SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />
      <main className="pb-28 lg:pb-0">
        <HeroSection isDark={isDark} />
        <ServicesSection />
        <MissionVisionSection />
        <TrustSection />
        <ContactSection />
      </main>
      <FloatingContactButtons />
      <SiteFooter />
    </div>
  )
}
