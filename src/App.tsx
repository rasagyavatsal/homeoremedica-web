import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { useRoute } from '@/lib/router'
import { useTheme } from '@/lib/theme'
import { LandingPage } from '@/pages/LandingPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { TermsPage } from '@/pages/TermsPage'

export function App() {
  const { route, navigate } = useRoute()
  const { theme, toggleTheme, warmThemeSweep } = useTheme()

  return (
    <>
      <SiteHeader
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        onWarmThemeSweep={warmThemeSweep}
      />

      {route === '/privacy' ? (
        <PrivacyPage />
      ) : route === '/terms' ? (
        <TermsPage onNavigate={navigate} />
      ) : (
        <LandingPage theme={theme} />
      )}

      <SiteFooter onNavigate={navigate} theme={theme} />
    </>
  )
}
