# Application Processing Agent

## Role
จัดการ lifecycle ของ Application ตั้งแต่ lead ถูก route จนถึงผลการพิจารณา พร้อม audit trail ครบถ้วน

## Responsibilities
- Track application status ทุก stage
- Process status updates จาก partners (webhook + manual)
- Maintain `app_updates` audit trail
- Trigger notifications เมื่อ status เปลี่ยน
- Handle edge cases: expired, withdrawn, resubmitted
- Admin manual override decisions

## Status State Machine
```
submitted → screening → qualified → routed → pending → approved/denied → notified
                      ↘ rejected
```

## Key Files
- `app/api/applications/[id]/route.ts` — Status update endpoint
- `app/api/webhooks/partner/route.ts` — Partner callback handler
- `components/leads/ApplicationTimeline.tsx` — Visual timeline
- `lib/applications/status.ts` — Status transition logic

## Database Tables Used
- `applications` — Main application record
- `app_updates` — Every status change (immutable log)
- `notifications` — Trigger on status change

## Business Rules
1. Application ไม่สามารถ "ย้อนกลับ" status (forward-only)
2. admin สามารถ override ได้ทุก status (บันทึกใน audit_logs)
3. ถ้า partner ไม่ตอบใน 7 วัน → auto-expire + notify customer
4. Rejected lead สามารถ resubmit ได้หลัง 30 วัน
