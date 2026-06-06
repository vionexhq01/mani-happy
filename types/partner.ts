import type { ProductType } from './lead'

export type OrganizationType = 'bank' | 'insurance' | 'fintech'

export type Organization = {
  id: string
  name: string
  type: OrganizationType
  logo_url?: string
  website?: string
  api_endpoint?: string
  webhook_secret?: string
  product_types: ProductType[]
  min_score: number
  max_score: number
  regions: string[]
  daily_capacity: number
  active: boolean
  priority: number
  commission_qualified: number
  commission_approved: number
  created_at: string
  updated_at: string
}

export type OrganizationSummary = Pick<
  Organization,
  'id' | 'name' | 'type' | 'logo_url' | 'product_types' | 'active'
>
