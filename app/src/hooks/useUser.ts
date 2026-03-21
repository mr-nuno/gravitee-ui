import { useEffect } from 'react'
import { userService } from '@services'
import { useObservable } from './useObservable.ts'

export const useUser = () => {
  const user = useObservable(userService.user$, null)

  useEffect(() => {
    const sub = userService.fetchUser().subscribe()
    return () => { sub.unsubscribe() }
  }, [])

  return { user }
}

export const useNotifications = () => {
  const notifications = useObservable(userService.notifications$, [])

  useEffect(() => {
    const sub = userService.fetchNotifications().subscribe()
    return () => { sub.unsubscribe() }
  }, [])

  return { notifications }
}
