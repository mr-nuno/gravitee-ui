import { from } from 'rxjs'
import { apiClient } from './axios.ts'
import type { Token } from '@types'

export const authService = {
  login: (username: string, password: string) => {
    const credentials = btoa(`${username}:${password}`)
    return from(
      apiClient.post<Token>('/auth/login', null, {
        headers: { Authorization: `Basic ${credentials}` },
      }),
    )
  },

  logout: () => from(apiClient.post<void>('/auth/logout')),
}
