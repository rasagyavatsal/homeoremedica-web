import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { sweepFrom, sweepPage, warmSweep } from '@/components/liquid-glass/glass-sweep'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'homeoremedica.theme'
const LIGHT_META = '#f7f5f0'
const DARK_META = '#141412'

// Botanical herb wave: deep forest, brand herb, soft sage, pale mist.
const HERB_SWEEP = ['#1a2d22', '#3d6b4f', '#92b99c', '#dde9df']

// Liquid Glass theme-turn tuning (quick lean with no blow, narrow soft-edged band).
const THEME_TURN = {
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
} as const

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  const current = document.documentElement.dataset.theme
  if (current === 'light' || current === 'dark') return current
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access failures.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function writeThemeToDom(theme: Theme, persist: boolean) {
  const dark = theme === 'dark'
  document.documentElement.dataset.theme = theme
  document.documentElement.classList.toggle('dark', dark)
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute('content', dark ? DARK_META : LIGHT_META)
  }
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignore storage access failures.
    }
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme)
  const cancelWarmRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    writeThemeToDom(theme, false)
  }, [theme])

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return
      } catch {
        // Follow system if storage is unavailable.
      }
      const next: Theme = event.matches ? 'dark' : 'light'
      writeThemeToDom(next, false)
      setTheme(next)
    }
    query.addEventListener('change', onChange)
    return () => {
      query.removeEventListener('change', onChange)
      cancelWarmRef.current?.()
    }
  }, [])

  const warmThemeSweep = useCallback((button: Element) => {
    cancelWarmRef.current?.()
    cancelWarmRef.current = warmSweep(button, 'top')
  }, [])

  const toggleTheme = useCallback(
    (button: Element) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark'
      const change = () => {
        flushSync(() => {
          writeThemeToDom(next, true)
          setTheme(next)
        })
      }
      const played = sweepPage({
        ...sweepFrom(button, 'top'),
        colors: HERB_SWEEP,
        tune: THEME_TURN,
        work: Promise.resolve(),
        change,
      })
      if (!played) change()
    },
    [theme],
  )

  return { theme, dark: theme === 'dark', toggleTheme, warmThemeSweep }
}
