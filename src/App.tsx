import { BotanicalGrid } from '@/components/BotanicalGrid'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { useRoute } from '@/lib/router'
import { useTheme } from '@/lib/theme'
import { LandingPage } from '@/pages/LandingPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { TermsPage } from '@/pages/TermsPage'

export function App() {
  const { route, navigate } = useRoute()
  const { dark, toggleTheme, warmThemeSweep } = useTheme()
  const isLanding = route === '/'

  return (
    <>
      <div className="relative isolate flex flex-1 flex-col overflow-x-clip">
        <BotanicalGrid
          fadeBottom={!isLanding}
          className={
            isLanding
              ? 'absolute inset-0 -z-10'
              : 'absolute inset-x-0 top-0 -z-10 h-[24rem]'
          }
        />

        <SiteHeader
          route={route}
          onNavigate={navigate}
          dark={dark}
          onToggleTheme={toggleTheme}
          onWarmThemeSweep={warmThemeSweep}
        />

        {route === '/privacy' ? (
          <PrivacyPage />
        ) : route === '/terms' ? (
          <TermsPage onNavigate={navigate} />
        ) : (
          <LandingPage />
        )}
      </div>

      <SiteFooter onNavigate={navigate} />
    </>
  )
}
