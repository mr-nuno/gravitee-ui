import { BehaviorSubject, from } from 'rxjs'
import { tap, finalize } from 'rxjs/operators'
import { apiClient } from './axios.ts'
import type { Subscription, SubscriptionsResponse, CreateSubscriptionRequest } from '@types'
import type { PaginationParams } from '@types'

export interface GetSubscriptionsParams extends PaginationParams {
  applicationId?: string
  apiId?: string
  status?: string
}

const subscriptions$ = new BehaviorSubject<Subscription[]>([])
const subscriptionsLoading$ = new BehaviorSubject<boolean>(false)

const fetchSubscriptions = (params?: GetSubscriptionsParams) => {
  subscriptionsLoading$.next(true)
  return from(apiClient.get<SubscriptionsResponse>('/subscriptions', { params })).pipe(
    tap(({ data }) => { subscriptions$.next(data.data) }),
    finalize(() => { subscriptionsLoading$.next(false) }),
  )
}

const createSubscription = (data: CreateSubscriptionRequest) =>
  from(apiClient.post<Subscription>('/subscriptions', data))

const closeSubscription = (subscriptionId: string) =>
  from(apiClient.post<Subscription>(`/subscriptions/${subscriptionId}/_close`))

export const subscriptionService = {
  subscriptions$,
  subscriptionsLoading$,
  fetchSubscriptions,
  createSubscription,
  closeSubscription,
}
