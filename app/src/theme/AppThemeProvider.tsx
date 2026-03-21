import { useState, useEffect, useMemo, type ReactNode } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { lightTheme, darkTheme } from './index.ts'
import { ThemeContext, type ThemeSetting } from './ThemeContext'

interface AppThemeProviderProps {
  children: ReactNode
}

export const AppThemeProvider = ({ children }: AppThemeProviderProps) => {
  const [themeSetting, _setThemeSetting] = useState<ThemeSetting>('system')
  const [systemMode, setSystemMode] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    const saved = localStorage.getItem('gravitee-theme-setting') as ThemeSetting
    if (saved === 'light' || saved === 'dark' || saved === 'system') {
      _setThemeSetting(saved)
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    setSystemMode(mediaQuery.matches ? 'dark' : 'light')

    const handler = (e: MediaQueryListEvent) => setSystemMode(e.matches ? 'dark' : 'light')

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler)
      return () => mediaQuery.removeEventListener('change', handler)
    } else {
      // @ts-ignore
      mediaQuery.addListener(handler)
      // @ts-ignore
      return () => mediaQuery.removeListener(handler)
    }
  }, [])

  const setThemeSetting = (setting: ThemeSetting) => {
    _setThemeSetting(setting)
    localStorage.setItem('gravitee-theme-setting', setting)
  }

  const mode = themeSetting === 'system' ? systemMode : themeSetting
  const theme = useMemo(() => (mode === 'dark' ? darkTheme : lightTheme), [mode])

  return (
    <ThemeContext.Provider value={{ mode, themeSetting, setThemeSetting }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}
