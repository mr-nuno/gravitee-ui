import type { PaginatedResponse } from './common.types.ts'

export type SubscriptionStatus = 'PENDING' | 'ACCEPTED' | 'CLOSED' | 'REJECTED' | 'PAUSED'
export type ConsumerStatus = 'STARTED' | 'STOPPED' | 'FAILURE'

export interface Subscription {
  id: string
  api: string
  application: string
  plan: string
  request?: string
  reason?: string
  created_at?: string
  updated_at?: string
  processed_at?: string
  start_at?: string
  end_at?: string
  closed_at?: string
  subscribed_by?: string
  status: SubscriptionStatus
  consumerStatus?: ConsumerStatus
}

export interface CreateSubscriptionRequest {
  apiId: string
  planId: string
  applicationId: string
  request?: string
}

export type SubscriptionsResponse = PaginatedResponse<Subscription>
