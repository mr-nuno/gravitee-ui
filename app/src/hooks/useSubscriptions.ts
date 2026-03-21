import { useEffect } from 'react'
import { subscriptionService } from '@services'
import { useObservable } from './useObservable.ts'
import type { GetSubscriptionsParams } from '@services/subscription.service.ts'

export const useSubscriptions = (params?: GetSubscriptionsParams) => {
  const subscriptions = useObservable(subscriptionService.subscriptions$, [])
  const loading = useObservable(subscriptionService.subscriptionsLoading$, false)

  useEffect(() => {
    const sub = subscriptionService.fetchSubscriptions(params).subscribe()
    return () => { sub.unsubscribe() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { subscriptions, loading }
}
