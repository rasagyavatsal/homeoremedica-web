(() => {
  const KEY = 'homeoremedica.theme'
  const DARK_META = '#141412'
  const LIGHT_META = '#f7f5f0'
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

  function currentTheme() {
    const saved = document.documentElement.dataset.theme
    if (saved === 'light' || saved === 'dark') return saved
    return darkQuery.matches ? 'dark' : 'light'
  }

  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.content = theme === 'dark' ? DARK_META : LIGHT_META
    }
    if (persist) {
      try {
        localStorage.setItem(KEY, theme)
      } catch {}
    }
    syncButtons()
  }

  function syncButtons() {
    const dark = currentTheme() === 'dark'
    for (const btn of document.querySelectorAll('[data-theme-toggle]')) {
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme')
      btn.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme')
      const sun = btn.querySelector('[data-icon-sun]')
      const moon = btn.querySelector('[data-icon-moon]')
      if (sun) sun.toggleAttribute('hidden', !dark)
      if (moon) moon.toggleAttribute('hidden', dark)
    }
  }

  for (const btn of document.querySelectorAll('[data-theme-toggle]')) {
    btn.addEventListener('click', () => {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true)
    })
  }

  darkQuery.addEventListener('change', () => {
    if (!document.documentElement.dataset.theme) syncButtons()
  })

  syncButtons()

  // Activate a video slot automatically once its recording file is present and loads metadata.
  for (const slot of document.querySelectorAll('[data-video-slot]')) {
    const video = slot.querySelector('.demo-video')
    if (!video) continue
    const reveal = () => {
      if (video.videoWidth > 0) slot.classList.add('is-ready')
    }
    video.addEventListener('loadedmetadata', reveal)
    if (video.readyState >= 1) reveal()
  }
})()
