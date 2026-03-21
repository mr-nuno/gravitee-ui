import { BehaviorSubject, from } from 'rxjs'
import { tap } from 'rxjs/operators'
import { apiClient } from './axios.ts'
import type { User, Notification, PaginatedResponse } from '@types'

const user$ = new BehaviorSubject<User | null>(null)
const notifications$ = new BehaviorSubject<Notification[]>([])

const fetchUser = () =>
  from(apiClient.get<User>('/user')).pipe(
    tap(({ data }) => { user$.next(data) }),
  )

const fetchNotifications = () =>
  from(apiClient.get<PaginatedResponse<Notification>>('/user/notifications')).pipe(
    tap(({ data }) => { notifications$.next(data.data) }),
  )

export const userService = {
  user$,
  notifications$,
  fetchUser,
  fetchNotifications,
}
