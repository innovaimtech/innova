import { MoonStar, SunMedium } from 'lucide-react'

type ThemeToggleProps = {
  isDark: boolean
  onToggle: () => void
}

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="glow-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel-strong)] text-xs font-semibold text-[var(--text)] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
      aria-label={`Cambiar a tema ${isDark ? 'claro' : 'oscuro'}`}
    >
      {isDark ? <SunMedium className="h-4 w-4 text-[var(--secondary)] sm:h-4 sm:w-4" /> : <MoonStar className="h-4 w-4 text-[var(--primary)] sm:h-4 sm:w-4" />}
      <span className="hidden sm:inline">{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
    </button>
  )
}
