import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createHmac } from 'crypto'

function verifySignature(body: string, signature: string | null, secret: string): boolean {
  if (!signature) return false
  const expected = createHmac('sha256', secret).update(body).digest('hex')
  return `sha256=${expected}` === signature
}

export async function POST(req: Request) {
  const body = await req.text()
  const signature = req.headers.get('x-signature')

  if (!verifySignature(body, signature, process.env.WEBHOOK_SECRET ?? '')) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const payload = JSON.parse(body) as {
    partner_reference_id: string
    status: string
    message?: string
    approved_amount?: number
    approved_rate?: number
  }

  const supabase = await createClient()

  const { data: application, error: findError } = await supabase
    .from('applications')
    .select('id, lead_id')
    .eq('partner_reference_id', payload.partner_reference_id)
    .single()

  if (findError || !application) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 })
  }

  const { error: updateError } = await supabase
    .from('applications')
    .update({
      status: payload.status,
      partner_message: payload.message,
      approved_amount: payload.approved_amount,
      approved_rate: payload.approved_rate,
      decision_date: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', application.id)

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 })
  }

  await supabase.from('app_updates').insert({
    application_id: application.id,
    status: payload.status,
    message: payload.message,
    source: 'webhook',
  })

  return NextResponse.json({ received: true })
}
