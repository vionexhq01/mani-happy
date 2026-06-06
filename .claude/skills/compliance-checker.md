# Compliance Checker — Skill

## Purpose
ตรวจสอบ PDPA compliance, data protection, KYC requirements สำหรับ features ที่จัดการ sensitive financial data

## PDPA Checklist (Thailand)

### Before Building a Feature
```
[ ] ข้อมูลที่เก็บ จำเป็นต้องเก็บจริงหรือไม่? (Data minimization)
[ ] มี consent mechanism ก่อนเก็บ/share ข้อมูลหรือไม่?
[ ] ลูกค้าทราบว่าข้อมูลไปที่ไหนบ้าง?
[ ] มีกระบวนการ data deletion request หรือไม่?
[ ] Sensitive data (national ID, income) เข้ารหัสหรือไม่?
[ ] RLS policy บังคับใน Supabase หรือไม่?
[ ] Audit log บันทึก action นี้หรือไม่?
```

### Consent Data Model
```typescript
type ConsentRecord = {
  user_id: string
  consent_type: 'data_collection' | 'data_sharing' | 'marketing'
  partner_id?: string      // null = platform consent, set = partner-specific
  granted_at: string       // ISO 8601
  ip_address: string
  user_agent: string
  version: string          // consent policy version
  revoked_at?: string
}
```

## KYC Levels for Financial Products
| Product | KYC Level | Required Data |
|---|---|---|
| Insurance (low) | Basic | Name, phone, DOB |
| Personal Loan | Standard | + National ID, income proof |
| Home Loan | Enhanced | + Employment, bank statement |
| Mortgage | Full | + Property valuation, tax records |

## Audit Log Pattern
```typescript
// lib/compliance/audit.ts
export async function logAuditEvent(event: {
  user_id: string
  action: 'create' | 'read' | 'update' | 'delete' | 'export' | 'share'
  resource_type: string
  resource_id: string
  metadata?: Record<string, unknown>
}) {
  const supabase = createServiceClient()
  await supabase.from('audit_logs').insert({
    ...event,
    ip_address: getClientIP(),
    user_agent: getUserAgent(),
  })
}
```

## Data Retention Policy
- Lead data: 2 ปีหลัง last activity
- Application data: 5 ปี (financial regulation)
- Audit logs: 7 ปี (ไม่ลบ)
- User accounts: ลบได้เมื่อ request + ไม่มี active applications

## How to Use
> "review PDPA compliance สำหรับ document upload feature — ใช้ compliance-checker skill"
> "audit lead sharing กับ partner — ใช้ compliance-checker skill"
