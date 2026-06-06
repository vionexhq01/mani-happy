export type LeadStatus =
  | 'submitted'
  | 'screening'
  | 'qualified'
  | 'rejected'
  | 'routed'
  | 'pending'
  | 'approved'
  | 'denied'
  | 'notified'
  | 'expired'

export type ProductType =
  | 'personal_loan'
  | 'home_loan'
  | 'car_loan'
  | 'credit_card'
  | 'life_insurance'
  | 'health_insurance'
  | 'motor_insurance'

export type EmploymentStatus =
  | 'permanent'
  | 'contract'
  | 'self_employed'
  | 'business_owner'
  | 'retired'
  | 'unemployed'

export type Lead = {
  id: string
  user_id: string
  product_type: ProductType
  // Personal info
  first_name: string
  last_name: string
  email: string
  phone: string
  date_of_birth: string
  // Financial info
  employment_status: EmploymentStatus
  monthly_income: number
  monthly_expenses: number
  monthly_debt: number
  // Product needs
  requested_amount?: number
  loan_term_months?: number
  // Qualification
  qualification_score: number
  status: LeadStatus
  rejection_reason?: string
  // Consent
  pdpa_consent: boolean
  data_sharing_consent: boolean
  consent_timestamp?: string
  // Timestamps
  created_at: string
  updated_at: string
}

export type LeadInsert = Omit<Lead, 'id' | 'qualification_score' | 'status' | 'created_at' | 'updated_at'>

export type LeadSummary = Pick<Lead, 'id' | 'product_type' | 'status' | 'qualification_score' | 'created_at'>

export type QualificationResult = {
  status: 'qualified' | 'rejected' | 'manual_review'
  score: number
  reason?: string
}
