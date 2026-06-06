# Partner API Connector — Skill

## Purpose
เชื่อมต่อกับ partner systems (ธนาคาร/ประกัน) ผ่าน REST APIs และ webhook callbacks

## Standard Integration Pattern

### Outbound: Send Lead to Partner
```typescript
// lib/partners/connector.ts
export async function sendLeadToPartner(
  lead: Lead,
  partner: Organization
): Promise<{ success: boolean; referenceId?: string }> {
  const payload = transformLeadToPartnerFormat(lead, partner.type)
  
  const response = await fetch(partner.api_endpoint, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${partner.api_key}`,
      'Content-Type': 'application/json',
      'X-Idempotency-Key': lead.id,
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    await logPartnerError(partner.id, lead.id, response.status)
    return { success: false }
  }

  const data = await response.json()
  return { success: true, referenceId: data.reference_id }
}
```

### Inbound: Receive Webhook from Partner
```typescript
// app/api/webhooks/partner/route.ts
export async function POST(req: Request) {
  const signature = req.headers.get('x-signature')
  const body = await req.text()
  
  if (!verifySignature(body, signature, process.env.WEBHOOK_SECRET!)) {
    return Response.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const payload = JSON.parse(body)
  await processPartnerUpdate(payload)
  return Response.json({ received: true })
}
```

## Partner Data Format (Standardized)
```typescript
type PartnerLeadPayload = {
  external_lead_id: string      // our lead.id
  applicant_name: string
  product_type: string
  requested_amount: number
  monthly_income: number
  qualification_score: number
  consent_timestamp: string     // ISO 8601
}
```

## How to Use
> "เชื่อมต่อกับ Kasikorn Bank API — ใช้ partner-api-connector skill"
> "setup webhook สำหรับ AIA insurance — ใช้ partner-api-connector skill"
