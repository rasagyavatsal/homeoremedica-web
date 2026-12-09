import type { MouseEvent } from 'react'

import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { BrandMark, BrandWordmark } from '@/components/BrandMark'
import { CONTACT_EMAIL } from '@/data/content'
import type { RoutePath } from '@/lib/router'

interface SiteFooterProps {
  onNavigate: (to: RoutePath) => void
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleLink = (to: RoutePath) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onNavigate(to)
  }

  return (
    <footer className="border-t border-[var(--hr-border)] bg-[var(--hr-surface)] py-7">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-5 px-5 md:px-8">
        <div>
          <a
            href="/"
            onClick={handleLink('/')}
            className="inline-flex items-center gap-2.5 rounded-lg no-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--hr-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hr-surface)]"
          >
            <BrandMark />
            <BrandWordmark />
          </a>
          <p className="mt-1.5 text-[13px] text-[var(--hr-text-muted)]">
            AI reference tool for homeopathy practitioners.
          </p>
        </div>

        <GlassButtonGroup
          aria-label="Footer links"
          size="sm"
          material="tinted"
          className="bg-paper-0 text-paper-900 dark:bg-paper-850 dark:text-paper-100"
        >
          <GlassButtonGroupItem asChild>
            <a href="/privacy" onClick={handleLink('/privacy')} className="no-underline">
              Privacy Policy
            </a>
          </GlassButtonGroupItem>
          <GlassButtonGroupItem asChild>
            <a href="/terms" onClick={handleLink('/terms')} className="no-underline">
              Terms of Use
            </a>
          </GlassButtonGroupItem>
          <GlassButtonGroupItem asChild>
            <a href={`mailto:${CONTACT_EMAIL}`} className="no-underline">
              Contact
            </a>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
    </footer>
  )
}
