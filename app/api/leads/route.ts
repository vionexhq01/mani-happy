import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { fullLeadSchema } from '@/lib/utils/validation'
import { calculateLeadScore, qualifyLead } from '@/lib/leads/scoring'

export async function GET() {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data: leads, error } = await supabase
    .from('leads')
    .select('id, product_type, status, qualification_score, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ data: leads })
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const parsed = fullLeadSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const score = calculateLeadScore({
    monthly_income: parsed.data.monthly_income,
    monthly_debt: parsed.data.monthly_debt,
    monthly_expenses: parsed.data.monthly_expenses,
    employment_status: parsed.data.employment_status,
    date_of_birth: parsed.data.date_of_birth,
  })

  const qualification = qualifyLead(score, parsed.data.product_type)

  const { data: lead, error } = await supabase
    .from('leads')
    .insert({
      user_id: user.id,
      ...parsed.data,
      qualification_score: score,
      status: qualification.status === 'qualified' ? 'qualified' : 'rejected',
      rejection_reason: qualification.reason,
      consent_timestamp: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ data: lead }, { status: 201 })
}
