import { createTheme } from '@mui/material/styles'

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1a56db',
    },
    secondary: {
      main: '#7e3af2',
    },
  },
  shape: {
    borderRadius: 8,
  },
})

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#4f86f7',
    },
    secondary: {
      main: '#9f7aea',
    },
  },
  shape: {
    borderRadius: 8,
  },
})

export * from './ThemeContext'
