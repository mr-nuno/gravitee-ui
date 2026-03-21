import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { AppThemeProvider } from '@theme/AppThemeProvider.tsx'
import { router } from '@router'
import { authStore } from '@store/auth.store.ts'

window.addEventListener('auth:unauthorized', () => {
  authStore.clearAuth()
})

const root = document.getElementById('root')!
createRoot(root).render(
  <StrictMode>
    <AppThemeProvider>
      <RouterProvider router={router} />
    </AppThemeProvider>
  </StrictMode>,
)
