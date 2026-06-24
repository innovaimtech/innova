import { useEffect, useRef, useState } from 'react'
import { MessageCircleMore, Phone } from 'lucide-react'
import ThemeToggle from '@/components/ThemeToggle'

type SiteHeaderProps = {
  isDark: boolean
  onToggleTheme: () => void
}

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Misión y visión', href: '#mision-vision' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
]

export default function SiteHeader({ isDark, onToggleTheme }: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement | null>(null)

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = ''
      return undefined
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMobileMenu()
      }
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (!mobileMenuRef.current?.contains(event.target as Node)) {
        closeMobileMenu()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
    }
  }, [isMobileMenuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-muted)]/95 backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between gap-2 py-2.5 sm:gap-4 sm:py-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            className={`mobile-nav-toggle inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)] text-[var(--text)] lg:hidden ${
              isMobileMenuOpen ? 'mobile-nav-toggle-open' : ''
            }`}
            aria-label={isMobileMenuOpen ? 'Cerrar menu' : 'Abrir menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="mobile-nav-toggle-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <a href="#inicio" className="flex min-w-0 items-center" onClick={closeMobileMenu}>
            <img
              src={isDark ? '/brand/logo-header-dark.png' : '/brand/logo-header-light.png'}
              alt="Logo de Innova IM Tech SpA"
              className="h-9 w-auto max-w-[160px] sm:h-14 sm:max-w-none lg:h-16"
            />
          </a>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--text-soft)] lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-[var(--primary)]">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <a
            href="https://wa.me/56963329045"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-sm font-semibold text-[var(--text)] lg:inline-flex"
          >
            <MessageCircleMore className="h-4 w-4 text-[var(--primary)]" />
            WhatsApp
          </a>
          <a
            href="tel:+56963329045"
            className="hidden items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-blue-500/20 sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            +56 963329045
          </a>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="lg:hidden" aria-hidden={!isMobileMenuOpen}>
          <div className="mobile-menu-overlay mobile-menu-overlay-open fixed inset-0 top-[72px] z-30 sm:top-[84px]" />
          <div className="section-shell relative z-40 pb-4">
            <div
              id="mobile-navigation"
              ref={mobileMenuRef}
              className="mobile-menu-panel mobile-menu-panel-open surface-panel card-outline rounded-[1.75rem] p-4 shadow-2xl shadow-slate-950/10"
            >
              <nav className="flex flex-col gap-2">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--primary)]/8 hover:text-[var(--primary)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href="https://wa.me/56963329045"
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-4 py-3 text-sm font-semibold text-[var(--text)]"
                >
                  <MessageCircleMore className="h-4 w-4 text-[var(--primary)]" />
                  WhatsApp
                </a>
                <a
                  href="tel:+56963329045"
                  onClick={closeMobileMenu}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20"
                >
                  <Phone className="h-4 w-4" />
                  +56 963329045
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
