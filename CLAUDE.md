# Mani Happy — Banking & Insurance Referral Platform

## Product Overview

**Mani Happy** คือ Banking Product & Insurance Referral Platform ที่ช่วย:
1. **คัดกรองลูกค้า** (Lead Qualification) ด้วย scoring algorithm
2. **ส่ง Lead** ไปยังสถาบันการเงินที่เหมาะสม (ธนาคาร, ประกัน, FinTech)
3. **ติดตามสถานะ** Application พร้อม timeline แบบ real-time
4. **แจ้งผลกลับ** ผ่าน Email/SMS อัตโนมัติ

**Lead Lifecycle:**
```
Submitted → Screening → Qualified/Rejected → Routed to Partner → Approved/Denied → Notified
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16+ App Router |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Database** | Supabase (PostgreSQL + RLS) |
| **Auth** | Supabase Auth |
| **Real-time** | Supabase Realtime |
| **Forms** | React Hook Form + Zod |
| **Charts** | Recharts |
| **Deployment** | Vercel |

---

## User Roles

| Role | Description |
|---|---|
| **customer** | ลูกค้าที่ยื่น Lead และติดตามสถานะ |
| **partner** | สถาบันการเงิน (ธนาคาร/ประกัน) ที่รับ Lead |
| **admin** | ผู้ดูแลระบบ — manage users, leads, partners |

---

## Team Structure

```
Mani Happy
├── Lead Acquisition         → Lead form design, qualification UX
├── Partner Integration      → Bank/insurance APIs, webhook handlers
├── Application Processing   → Status tracking, decision engine
├── Compliance & Risk        → KYC, PDPA, audit logs
├── Customer Experience      → Dashboard UI, notifications
├── Platform Engineering     → Next.js, Supabase, CI/CD
└── Analytics & Reporting    → Conversion funnels, ROI tracking
```

แต่ละทีมมี Agent ของตัวเองใน `.claude/agents/`

---

## Key Commands

```bash
# ออกแบบ lead form specification
/lead-spec [product-type] [target-segment]

# สร้าง partner integration spec
/partner-spec [institution-name] [type: bank|insurance|fintech]

# ออกแบบ Supabase schema
/db-schema [feature]

# สร้าง qualification/scoring rules
/qualification-rules [product-type]

# ออกแบบ REST API spec
/api-spec [endpoint]

# Review PDPA compliance
/compliance-audit [feature]

# ออกแบบ notification workflow
/notification-flow [event-type]

# สร้าง analytics report spec
/analytics-report [metric]
```

---

## Code Conventions

### Git
- Branch: `<team>/<type>/<short-description>`
  เช่น `platform/feat/lead-qualification-form`, `partner/fix/webhook-retry`
- Commit: `[TEAM] type: description`
  เช่น `[PLATFORM] feat: add multi-step lead form`, `[PARTNER] fix: handle webhook timeout`

### Code
- ภาษา: TypeScript ทั้งหมด (strict mode)
- Server Components by default — Client Components เฉพาะส่วนที่ต้องการ interactivity
- Server Actions สำหรับ form mutations
- RLS ที่ Supabase level — ไม่พึ่ง application logic สำหรับ access control
- ห้าม commit secrets ใดๆ ใช้ `.env.local` หรือ Vercel env vars
- **อ่าน `node_modules/next/dist/docs/` ก่อนเขียน code** — Next.js 16 มี breaking changes

### File Structure
- Route-specific components อยู่ใน `app/<route>/_components/`
- Shared components อยู่ใน `components/`
- Business logic อยู่ใน `lib/`
- TypeScript types อยู่ใน `types/`

---

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
WEBHOOK_SECRET=
```

ดูตัวอย่างทั้งหมดใน `.env.example`

---

## Agents & Skills

| Agent | File | ใช้เมื่อ |
|---|---|---|
| Lead Acquisition | `.claude/agents/lead-acquisition.md` | Lead form, qualification, UX |
| Partner Integration | `.claude/agents/partner-integration.md` | APIs, webhooks, routing |
| Application Processing | `.claude/agents/application-processing.md` | Status tracking, decisions |
| Compliance & Risk | `.claude/agents/compliance-risk.md` | PDPA, KYC, audit |
| Customer Experience | `.claude/agents/customer-experience.md` | UI, notifications |
| Platform Engineering | `.claude/agents/platform-engineering.md` | Next.js, Supabase, infra |
| Analytics & Reporting | `.claude/agents/analytics-reporting.md` | Metrics, funnels, ROI |

| Skill | File | ใช้เมื่อ |
|---|---|---|
| Lead Qualification Engine | `.claude/skills/lead-qualification-engine.md` | Scoring algorithm |
| Partner API Connector | `.claude/skills/partner-api-connector.md` | API integration |
| Supabase Schema Builder | `.claude/skills/supabase-schema-builder.md` | DB design + RLS |
| Next.js Component Builder | `.claude/skills/nextjs-component-builder.md` | App Router components |
| Lead Routing Logic | `.claude/skills/lead-routing-logic.md` | Partner matching rules |
| Notification System | `.claude/skills/notification-system.md` | Email/SMS/realtime |
| Compliance Checker | `.claude/skills/compliance-checker.md` | PDPA, data protection |
