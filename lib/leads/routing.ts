import type { Lead } from '@/types/lead'
import type { Organization } from '@/types/partner'
import { createClient } from '@/lib/supabase/server'

export async function findEligiblePartners(lead: Lead): Promise<Organization[]> {
  const supabase = await createClient()

  const { data: partners, error } = await supabase
    .from('organizations')
    .select('*')
    .eq('active', true)
    .contains('product_types', [lead.product_type])
    .lte('min_score', lead.qualification_score)
    .gte('max_score', lead.qualification_score)

  if (error || !partners?.length) return []

  // Exclude partners with recent applications for this lead's email
  const { data: recentApps } = await supabase
    .from('applications')
    .select('partner_id')
    .eq('lead_id', lead.id)
    .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString())

  const recentPartnerIds = new Set(recentApps?.map((a) => a.partner_id) ?? [])

  return (partners as Organization[])
    .filter((p) => !recentPartnerIds.has(p.id))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3)
}
