import type { Links, PaginatedResponse } from './common.types.ts'
import type { User } from './user.types.ts'

export interface Application {
  id?: string
  name?: string
  description?: string
  domain?: string
  applicationType?: string
  origin?: string
  hasClientId?: boolean
  owner?: User
  created_at?: string
  updated_at?: string
  api_key_mode?: string
  _links?: Links
}

export interface ApplicationMember {
  id?: string
  reference?: string
  display_name?: string
  role: string
}

export type ApplicationsResponse = PaginatedResponse<Application>
export type ApplicationMembersResponse = PaginatedResponse<ApplicationMember>
