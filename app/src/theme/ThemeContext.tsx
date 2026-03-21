import { createContext, useContext } from 'react'

export type ThemeSetting = 'light' | 'dark' | 'system'

export interface ThemeContextType {
  mode: 'light' | 'dark'
  themeSetting: ThemeSetting
  setThemeSetting: (setting: ThemeSetting) => void
}

export const ThemeContext = createContext<ThemeContextType>({
  mode: 'dark',
  themeSetting: 'system',
  setThemeSetting: () => {},
})

export const useThemeContext = () => useContext(ThemeContext)
