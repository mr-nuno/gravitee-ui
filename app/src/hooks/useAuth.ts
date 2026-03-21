import { useState } from 'react'
import { useNavigate } from 'react-router'
import { authStore } from '@store/auth.store.ts'
import { authService, userService, primeXsrfToken, managementAuthService, primeManagementXsrfToken } from '@services'
import { useObservable } from './useObservable.ts'

export const useAuthState = () =>
  useObservable(authStore.authState$, authStore.authState$.getValue())

export const useLogin = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = (username: string, password: string) => {
    setLoading(true)
    setError(null)

    // Prime both XSRF tokens concurrently before any mutating request.
    void Promise.all([primeXsrfToken(), primeManagementXsrfToken()]).then(() => {
      authService.login(username, password).subscribe({
        next: () => {
          // Management login is non-fatal — portal works even if management fails.
          managementAuthService.login(username, password).subscribe({
            next: () => { loadUser() },
            error: () => { loadUser() },
          })
        },
        error: () => {
          setError('Invalid username or password.')
          setLoading(false)
        },
      })
    })

    const loadUser = () => {
      userService.fetchUser().subscribe({
        next: ({ data }) => {
          authStore.setUser(data)
          void navigate('/catalog')
        },
        error: () => {
          setError('Failed to load user profile.')
          setLoading(false)
        },
      })
    }
  }

  return { login, loading, error }
}

export const useLogout = () => {
  const navigate = useNavigate()

  const logout = () => {
    authService.logout().subscribe({
      next: () => {
        authStore.clearAuth()
        void navigate('/login')
      },
      error: () => {
        authStore.clearAuth()
        void navigate('/login')
      },
    })
  }

  return { logout }
}
