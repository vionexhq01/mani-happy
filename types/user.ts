export type UserRole = 'customer' | 'partner' | 'admin'

export type User = {
  id: string
  email: string
  full_name?: string
  phone?: string
  role: UserRole
  organization_id?: string
  created_at: string
  updated_at: string
}

export type Notification = {
  id: string
  user_id: string
  lead_id?: string
  application_id?: string
  type: NotificationType
  title: string
  message: string
  read_at?: string
  created_at: string
}

export type NotificationType =
  | 'lead_submitted'
  | 'lead_qualified'
  | 'lead_rejected'
  | 'application_routed'
  | 'application_approved'
  | 'application_denied'
  | 'application_expired'
