import { from } from 'rxjs'
import { managementClient } from './management-axios.ts'

const login = (username: string, password: string) => {
  const credentials = btoa(`${username}:${password}`)
  return from(
    managementClient.post<unknown>('/user/login', null, {
      headers: { Authorization: `Basic ${credentials}` },
    }),
  )
}

export const managementAuthService = {
  login,
}
