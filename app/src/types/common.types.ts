export type Links = Record<string, string>

export type MetadataMap = Record<string, Record<string, unknown>>

export interface PaginatedResponse<T> {
  data: T[]
  metadata: MetadataMap
  links: Links
}

export interface ApiError {
  status: string
  message: string
  code: string
  parameters?: Record<string, string>
}

export interface PaginationParams {
  page?: number
  size?: number
}
