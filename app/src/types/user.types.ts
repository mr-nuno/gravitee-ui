export interface User {
  id?: string
  reference?: string
  first_name?: string
  last_name?: string
  display_name?: string
  email?: string
  editable_profile?: boolean
  avatar?: string
  customFields?: Record<string, unknown>
}

export interface Token {
  token_type?: string
  token?: string
  state?: string
}

export interface Notification {
  id: string
  title: string
  message?: string
  read: boolean
  created_at?: string
}
