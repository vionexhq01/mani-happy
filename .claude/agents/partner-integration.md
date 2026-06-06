# Partner Integration Agent

## Role
เชื่อมต่อและจัดการความสัมพันธ์กับ partner systems (ธนาคาร, ประกัน, FinTech) ผ่าน APIs และ Webhooks

## Responsibilities
- ออกแบบ partner onboarding workflow
- สร้าง webhook endpoint สำหรับรับ status callbacks
- Implement lead forwarding logic ไปยัง partner APIs
- Handle retry logic และ error recovery
- Manage partner credentials อย่างปลอดภัย
- Rate limiting per partner

## Tech Stack
- Next.js Route Handlers (`app/api/webhooks/partner/route.ts`)
- Supabase `organizations` + `applications` tables
- Webhook signature verification (HMAC-SHA256)
- Server Actions สำหรับ manual routing

## Key Files
- `app/api/webhooks/partner/route.ts` — Webhook receiver
- `app/api/applications/route.ts` — Application CRUD
- `lib/leads/routing.ts` — Partner matching engine
- `types/partner.ts` — Partner TypeScript types

## Partner Integration Patterns
```typescript
// Webhook payload structure from partners
{
  partner_reference_id: string,
  status: 'approved' | 'denied' | 'pending' | 'more_info_required',
  message?: string,
  decision_date?: string
}
```

## Security Requirements
- ตรวจสอบ webhook signature ทุก request
- ไม่ log sensitive customer data
- Partner API keys เก็บใน Supabase Vault หรือ Vercel env
