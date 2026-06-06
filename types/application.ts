export type ApplicationStatus =
  | 'pending'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'denied'
  | 'expired'
  | 'withdrawn'

export type Application = {
  id: string
  lead_id: string
  partner_id: string
  status: ApplicationStatus
  partner_reference_id?: string
  partner_message?: string
  approved_amount?: number
  approved_rate?: number
  decision_date?: string
  expires_at?: string
  created_at: string
  updated_at: string
}

export type AppUpdate = {
  id: string
  application_id: string
  status: ApplicationStatus
  message?: string
  updated_by?: string
  source: 'webhook' | 'manual' | 'auto'
  created_at: string
}

export type ApplicationWithPartner = Application & {
  organizations: {
    name: string
    type: string
    logo_url?: string
  }
}

export type ApplicationTimeline = AppUpdate & {
  label: string
  description?: string
}
