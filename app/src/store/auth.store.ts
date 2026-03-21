import { BehaviorSubject } from 'rxjs'
import type { User } from '@types'

export interface AuthState {
  isAuthenticated: boolean
  user: User | null
}

const STORAGE_KEY = 'gravitee-auth'

const loadFromStorage = (): AuthState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return JSON.parse(raw) as AuthState
    }
  } catch {
    // ignore
  }
  return { isAuthenticated: false, user: null }
}

const authState$ = new BehaviorSubject<AuthState>(loadFromStorage())

authState$.subscribe((state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
})

const setUser = (user: User) => {
  authState$.next({ isAuthenticated: true, user })
}

const clearAuth = () => {
  authState$.next({ isAuthenticated: false, user: null })
}

export const authStore = {
  authState$,
  setUser,
  clearAuth,
}
