export type MgmtLifecycleState = 'CREATED' | 'PUBLISHED' | 'UNPUBLISHED' | 'DEPRECATED'
export type MgmtGatewayState = 'STARTED' | 'STOPPED'
export type MgmtLifecycleAction = 'START' | 'STOP' | 'PUBLISH' | 'UNPUBLISH' | 'DEPRECATE'
export type MgmtPlanSecurity = 'API_KEY' | 'KEYLESS' | 'JWT' | 'OAUTH2'
export type MgmtPlanValidation = 'AUTO' | 'MANUAL'
export type MgmtPlanStatus = 'STAGING' | 'PUBLISHED' | 'DEPRECATED' | 'CLOSED'
export type MgmtPlanAction = 'PUBLISH' | 'CLOSE' | 'DEPRECATE'
export type MgmtSubscriptionStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CLOSED' | 'PAUSED'
export type MgmtPageType = 'MARKDOWN' | 'SWAGGER' | 'ASYNCAPI'

export interface ManagementApi {
  id: string
  name: string
  version: string
  description?: string
  lifecycle_state: MgmtLifecycleState
  state: MgmtGatewayState
  updated_at?: number
}

export interface ManagementPlan {
  id: string
  name: string
  security: MgmtPlanSecurity
  validation: MgmtPlanValidation
  status: MgmtPlanStatus
  description?: string
  order?: number
}

export interface ManagementPage {
  id: string
  name: string
  type: MgmtPageType
  published: boolean
  content?: string
}

export interface ManagementSubscription {
  id: string
  api: string
  application: string
  plan: string
  status: MgmtSubscriptionStatus
  subscriber_message?: string
  reason?: string
  created_at?: number
}

export interface CreateManagementPlanRequest {
  name: string
  security: MgmtPlanSecurity
  validation: MgmtPlanValidation
  description?: string
}

export interface CreateManagementPageRequest {
  name: string
  type: MgmtPageType
  content: string
  published?: boolean
}

export interface ImportUrlRequest {
  payload: string
}
