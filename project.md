# Mani Happy — Project Overview

## Vision

Mani Happy เป็น Digital Lead Referral Platform ที่ทำให้กระบวนการขอสินเชื่อ ประกัน และผลิตภัณฑ์การเงินเป็นเรื่องง่ายและโปร่งใส โดยเชื่อมลูกค้ากับสถาบันการเงินที่เหมาะสมที่สุด พร้อมระบบติดตามสถานะแบบ real-time

## Goals

1. **ลด friction** ในการเข้าถึงผลิตภัณฑ์ทางการเงิน — ลูกค้ายื่น Lead ครั้งเดียว ระบบส่งให้หลายสถาบัน
2. **เพิ่ม conversion rate** ด้วย lead scoring ที่แม่นยำ — ส่งเฉพาะ qualified leads ให้ partners
3. **สร้าง transparency** — ลูกค้าเห็น status ทุกขั้นตอน ไม่ต้องโทรถาม
4. **Automate follow-up** — แจ้งผลอัตโนมัติผ่าน email/SMS ทุก status change

---

## Target Users

### Customers (ลูกค้า)
- บุคคลทั่วไปที่ต้องการสินเชื่อ, ประกัน, หรือผลิตภัณฑ์การเงิน
- ต้องการกระบวนการที่ง่าย โปร่งใส และรวดเร็ว
- ต้องการทราบสถานะแบบ real-time

### Partners (สถาบันการเงิน)
- ธนาคาร (Personal Loan, Home Loan, Car Loan, Credit Card)
- บริษัทประกัน (Life, Health, Motor, Property)
- FinTech (P2P Lending, Nano Finance, Digital Banking)

### Admins (ผู้ดูแลระบบ)
- ทีมปฏิบัติการของ Mani Happy
- ตรวจสอบ leads, manage partners, ดู analytics

---

## Core Features

### 1. Multi-Step Lead Form
- Step 1: ข้อมูลส่วนตัว (ชื่อ, อีเมล, เบอร์โทร, อาชีพ)
- Step 2: ข้อมูลทางการเงิน (รายได้, ค่าใช้จ่าย, ภาระหนี้)
- Step 3: ความต้องการ (ประเภทผลิตภัณฑ์, วงเงิน, ระยะเวลา)
- Step 4: เอกสารประกอบ (upload หรือ link)
- Zod validation ทุก step

### 2. Lead Qualification & Scoring
- Scoring 0–100 จาก: รายได้, ประวัติหนี้, อาชีพ, ความต้องการ
- Rules-based qualification ตามประเภทผลิตภัณฑ์
- Auto-reject leads ที่ไม่ผ่าน criteria พื้นฐาน
- Manual override โดย admin

### 3. Partner Routing Engine
- จับคู่ lead กับ partner ที่เหมาะสมตาม: product type, score range, region
- ส่ง Lead หลาย partner พร้อมกัน (multi-route)
- Rate limiting per partner
- Fallback routing เมื่อ partner ไม่รับ

### 4. Application Status Tracking
- Timeline view แสดงทุก status change
- Real-time update ผ่าน Supabase Realtime
- Partner สามารถ update status ผ่าน webhook หรือ admin panel
- Status: `submitted` → `screening` → `qualified` / `rejected` → `routed` → `approved` / `denied` → `notified`

### 5. Notification System
- Email notification ทุก status change (via Resend/SendGrid)
- SMS notification สำหรับ critical updates (via Twilio)
- In-app notifications (Supabase Realtime)
- ลูกค้าตั้งค่า notification preferences ได้

### 6. Admin Dashboard
- Lead management: review, manual routing, override decisions
- Partner management: onboard, configure, view performance
- Analytics: conversion funnel, approval rates, revenue tracking
- Compliance: audit logs, PDPA data requests, data deletion

### 7. Partner Portal
- ดู leads ที่ถูก route มา
- Update application status
- Webhook configuration
- Performance reports

---

## Lead Lifecycle

```
[Customer submits form]
        ↓
   SUBMITTED (saved to DB)
        ↓
   SCREENING (auto scoring runs)
        ↓
   QUALIFIED (score ≥ threshold)
   REJECTED  (score < threshold or failed rules)
        ↓
   ROUTED (sent to matched partners)
        ↓
   PENDING (at partner side)
        ↓
   APPROVED (partner approves)
   DENIED   (partner denies)
        ↓
   NOTIFIED (customer informed via email/SMS)
```

---

## Partner Types & Products

| Partner Type | Products |
|---|---|
| **ธนาคาร** | Personal Loan, Home Loan, Car Loan, Credit Card |
| **ประกันชีวิต** | Term Life, Whole Life, Endowment |
| **ประกันสุขภาพ** | Individual Health, Group Health |
| **ประกันรถ** | Comprehensive, Third Party |
| **FinTech** | Nano Finance, P2P Lending, BNPL |

---

## Database Schema (Supabase)

```
auth.users              ← Supabase Auth (built-in)
public.users            ← Extended user profile (role, org_id)
public.organizations    ← Partner institutions
public.leads            ← Core lead entity
public.lead_answers     ← Qualification questionnaire answers
public.applications     ← Lead routed to partner
public.app_updates      ← Application status audit trail
public.notifications    ← In-app notifications
public.audit_logs       ← Compliance audit trail
```

---

## Tech Architecture

```
Browser (Next.js Client)
    ↕ (React Server Components + Server Actions)
Next.js App Router (Vercel Edge)
    ↕
Supabase (PostgreSQL + Auth + Realtime + Storage)
    ↕ (Webhooks)
Partner Systems (Bank/Insurance APIs)
```

---

## Deployment

| Environment | URL | Database |
|---|---|---|
| **Development** | `localhost:3000` | Supabase Local / Dev project |
| **Production** | Vercel → custom domain | Supabase Production |

---

## Compliance

- **PDPA (Thailand)**: ลูกค้าต้อง consent ก่อน data sharing
- **Data Retention**: ลบข้อมูลตามนโยบาย (2 ปี หรือตาม request)
- **Audit Trail**: ทุก action บันทึกใน `audit_logs`
- **Encryption**: ข้อมูล sensitive เข้ารหัส at-rest (Supabase default)
- **RLS**: Row Level Security บังคับทุก table
