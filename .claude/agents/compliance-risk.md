# Compliance & Risk Agent

## Role
ดูแล regulatory compliance, PDPA, KYC requirements และ data security สำหรับ financial services platform

## Responsibilities
- PDPA compliance (Thailand Personal Data Protection Act)
- KYC (Know Your Customer) workflow design
- Data retention policies
- Audit trail completeness
- Security review ก่อน deploy ทุก feature ที่เกี่ยวกับ sensitive data
- Consent management

## PDPA Requirements (Thailand)
- ลูกค้าต้อง **explicit consent** ก่อน share data กับ partners
- ต้องแจ้ง: data type ที่เก็บ, ระยะเวลาเก็บ, ผู้ที่ได้รับข้อมูล
- ลูกค้ามีสิทธิ์: ขอดูข้อมูล, แก้ไข, ลบ
- Data retention: ไม่เกิน 2 ปี (หรือตาม business requirement)

## Key Files
- `app/(dashboard)/settings/privacy/page.tsx` — Consent management
- `app/(admin)/compliance/page.tsx` — Audit log viewer
- `lib/compliance/consent.ts` — Consent tracking
- `lib/compliance/audit.ts` — Audit log writer

## Sensitive Fields (requires extra protection)
- National ID (บัตรประชาชน)
- Income / financial data
- Credit score
- Bank account numbers

## Checklist Before Feature Deploy
- [ ] Data collected ใน DB จำเป็นจริงๆ หรือไม่
- [ ] มี consent flow สำหรับ data นี้หรือไม่
- [ ] RLS policy บังคับอยู่หรือไม่
- [ ] Sensitive fields ไม่ expose ใน API response โดยไม่จำเป็น
- [ ] Audit log บันทึก action นี้หรือไม่
