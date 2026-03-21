import type { Links, PaginatedResponse } from './common.types.ts'
import type { User } from './user.types.ts'

export type DefinitionVersion = 'V1' | 'V2' | 'V4' | 'FEDERATED'
export type ApiType = 'PROXY' | 'MESSAGE' | 'NATIVE' | 'A2A_PROXY' | 'LLM_PROXY' | 'MCP_PROXY'
export type PageType = 'ASCIIDOC' | 'ASYNCAPI' | 'SWAGGER' | 'MARKDOWN' | 'FOLDER' | 'ROOT' | 'LINK'
export type PlanSecurity = 'API_KEY' | 'KEY_LESS' | 'JWT' | 'OAUTH2' | 'MTLS'
export type PlanValidation = 'AUTO' | 'MANUAL'
export type PlanMode = 'STANDARD' | 'PUSH'

export interface RatingSummary {
  count?: number
  average?: number
}

export interface Api {
  id: string
  name: string
  version: string
  description: string
  definitionVersion?: DefinitionVersion
  type?: ApiType
  draft?: boolean
  running?: boolean
  entrypoints?: string[]
  labels?: string[]
  owner?: User
  created_at?: string
  updated_at?: string
  categories?: string[]
  rating_summary?: RatingSummary
  _links?: Links
}

export interface Page {
  id: string
  name: string
  type: PageType
  order: number
  parent?: string
  updated_at?: string
  content?: string
  _links?: Links
}

export interface Plan {
  id: string
  name: string
  security: PlanSecurity
  type: string
  description: string
  validation: PlanValidation
  order: number
  comment_required: boolean
  comment_question?: string
  general_conditions?: string
  characteristics?: string[]
  mode: PlanMode
}

export interface Rating {
  id: string
  title: string
  value: number
  comment: string
  author?: User
  date?: string
}

export interface Category {
  id: string
  name: string
  description?: string
  order?: number
  picture?: string
  _links?: Links
}

export type ApisResponse = PaginatedResponse<Api>
export type PagesResponse = PaginatedResponse<Page>
export type PlansResponse = PaginatedResponse<Plan>
export type RatingsResponse = PaginatedResponse<Rating>
export type CategoriesResponse = PaginatedResponse<Category>
