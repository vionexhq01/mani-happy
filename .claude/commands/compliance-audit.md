---
name: compliance-audit
description: Review PDPA compliance และ data security สำหรับ feature
---

# Compliance Audit

Review compliance สำหรับ: **$ARGUMENTS**

## Audit Checklist

### PDPA (Thailand)
- [ ] Data collected มีความจำเป็น? (Data Minimization)
- [ ] มี explicit consent ก่อนเก็บข้อมูล?
- [ ] มี consent ก่อน share กับ partners?
- [ ] ลูกค้าทราบว่าข้อมูลไปที่ไหน?
- [ ] มีกระบวนการ data access request?
- [ ] มีกระบวนการ data deletion request?
- [ ] Data retention policy ถูกต้อง?

### Technical Security
- [ ] RLS policy ถูกต้องสำหรับทุก role?
- [ ] Sensitive fields ไม่ leak ใน API response?
- [ ] Webhook endpoints ตรวจ signature?
- [ ] API keys ไม่ hardcode ใน code?
- [ ] Input validation ป้องกัน injection?

### Audit Trail
- [ ] ทุก action บันทึกใน audit_logs?
- [ ] Log ระบุ user_id, timestamp, action, resource?
- [ ] Admin actions บันทึก?

## Output
1. **สิ่งที่ OK** — ผ่าน compliance
2. **Issues พบ** — พร้อม severity (Critical/High/Medium/Low)
3. **Action Items** — วิธีแก้ไขแต่ละ issue
4. **Code Changes** — ตัวอย่าง code ที่ต้องแก้
