import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useSyncExternalStore, type MouseEvent } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { BrandMark, BrandWordmark } from '@/components/BrandMark'
import type { RoutePath } from '@/lib/router'

const COMPACT_QUERY = '(max-width: 479px)'
const subscribeCompact = (onChange: () => void) => {
  const query = window.matchMedia(COMPACT_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

interface SiteHeaderProps {
  route: RoutePath
  onNavigate: (to: RoutePath) => void
  dark: boolean
  onToggleTheme: (button: Element) => void
  onWarmThemeSweep: (button: Element) => void
}

export function SiteHeader({
  route,
  onNavigate,
  dark,
  onToggleTheme,
  onWarmThemeSweep,
}: SiteHeaderProps) {
  const compact = useSyncExternalStore(
    subscribeCompact,
    () => window.matchMedia(COMPACT_QUERY).matches,
    () => false,
  )

  const handleLink = (to: RoutePath) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onNavigate(to)
  }

  const themeLabel = dark ? 'Switch to light theme' : 'Switch to dark theme'
  const controlSize = compact ? 'sm' : 'md'
  const linkSurface = `bg-paper-0 text-paper-900 dark:bg-paper-850 dark:text-paper-100 ${compact ? '!px-3' : ''}`

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:gap-4 sm:px-5 sm:py-4.5 md:px-8">
      <a
        href="/"
        onClick={handleLink('/')}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg no-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--hr-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hr-canvas)] sm:gap-2.5"
      >
        <BrandMark className="size-5.5 sm:size-6.5" />
        <BrandWordmark className="text-[1.2rem] sm:text-2xl" />
      </a>

      <nav aria-label="Site links" className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <GlassButton
          asChild
          size={controlSize}
          material="tinted"
          className={`${linkSurface} ${route === '/privacy' ? '!text-[var(--hr-accent-text)]' : ''}`}
        >
          <a
            href="/privacy"
            aria-current={route === '/privacy' ? 'page' : undefined}
            onClick={handleLink('/privacy')}
            className="no-underline"
          >
            Privacy
          </a>
        </GlassButton>

        <GlassButton
          asChild
          size={controlSize}
          material="tinted"
          className={`${linkSurface} ${route === '/terms' ? '!text-[var(--hr-accent-text)]' : ''}`}
        >
          <a
            href="/terms"
            aria-current={route === '/terms' ? 'page' : undefined}
            onClick={handleLink('/terms')}
            className="no-underline"
          >
            Terms
          </a>
        </GlassButton>

        <GlassButton
          size={controlSize}
          material="tinted"
          aria-label={themeLabel}
          title={themeLabel}
          className={`${compact ? 'w-8' : 'w-10'} !px-0 bg-paper-0 text-paper-900 dark:bg-paper-850 dark:text-paper-100`}
          onPointerEnter={(event) => onWarmThemeSweep(event.currentTarget)}
          onClick={(event) => onToggleTheme(event.currentTarget)}
        >
          <HugeiconsIcon icon={dark ? Sun03Icon : Moon02Icon} />
        </GlassButton>
      </nav>
    </header>
  )
}
