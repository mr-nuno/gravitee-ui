import { from } from 'rxjs'
import { managementClient } from './management-axios.ts'
import type { ManagementSubscription, MgmtSubscriptionStatus } from '@types'

interface FetchSubscriptionsParams {
  status?: MgmtSubscriptionStatus
  api?: string
}

const fetchMgmtSubscriptions = (params?: FetchSubscriptionsParams) =>
  from(managementClient.get<ManagementSubscription[]>('/subscriptions', { params }))

const approveSubscription = (id: string) =>
  from(managementClient.post<ManagementSubscription>(`/subscriptions/${id}/status`, { status: 'ACCEPTED' }))

const rejectSubscription = (id: string, reason?: string) =>
  from(managementClient.post<ManagementSubscription>(`/subscriptions/${id}/status`, { status: 'REJECTED', reason }))

export const managementSubscriptionService = {
  fetchMgmtSubscriptions,
  approveSubscription,
  rejectSubscription,
}
