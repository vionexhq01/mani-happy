# Mani Happy — Task Tracker

## Status Legend
- [ ] Pending
- [x] Completed
- [~] In Progress
- [!] Blocked

---

## Sprint 0: Foundation (Current)

### Project Setup
- [x] Create Next.js app (TypeScript + Tailwind + App Router)
- [x] Install packages: Supabase, react-hook-form, zod, recharts, lucide-react
- [x] Create CLAUDE.md
- [x] Create project.md
- [x] Create task.md
- [x] Setup .claude/ (agents, skills, commands)
- [~] Create Next.js app structure (pages, components, lib, types)
- [ ] Create .env.example
- [ ] Create .gitignore
- [ ] Initialize git + initial commit

### Supabase Setup
- [ ] Create/connect Supabase project via MCP
- [ ] Apply schema migration (8 tables)
- [ ] Configure RLS policies
- [ ] Setup Supabase Auth (email/password)
- [ ] Get project URL + anon key → add to .env.local

---

## Sprint 1: Lead Submission

### Lead Form (Multi-Step)
- [ ] Create `LeadQualificationForm` component (4 steps)
- [ ] Step 1: Personal info (name, email, phone, occupation)
- [ ] Step 2: Financial info (income, expenses, existing debt)
- [ ] Step 3: Product needs (type, amount, term)
- [ ] Step 4: Document upload (optional)
- [ ] Zod validation schemas for each step
- [ ] Form state management with React Hook Form

### Lead API
- [ ] `POST /api/leads` — create new lead
- [ ] `GET /api/leads` — list leads (with pagination)
- [ ] `GET /api/leads/[id]` — get lead detail
- [ ] Server Action: createLead (form submission)

### Lead Pages
- [ ] `/leads/new` — Lead application form page
- [ ] `/leads` — Lead list (customer's own leads)
- [ ] `/leads/[id]` — Lead detail + status timeline

---

## Sprint 2: Lead Qualification & Scoring

### Scoring Engine
- [ ] Define scoring rules per product type
- [ ] Implement `lib/leads/scoring.ts` — score calculation
- [ ] Implement `lib/leads/qualification.ts` — pass/fail rules
- [ ] Auto-trigger scoring on lead submission
- [ ] Store score in `leads.qualification_score`

### Status Automation
- [ ] Auto-update status: `submitted` → `screening` → `qualified/rejected`
- [ ] Email notification on qualification result
- [ ] Admin notification for borderline cases

---

## Sprint 3: Partner Routing

### Partner Setup
- [ ] Create `organizations` table seed data (3–5 sample partners)
- [ ] Partner matching algorithm in `lib/leads/routing.ts`
- [ ] Routing rules: product type, score range, region

### Lead Routing
- [ ] `POST /api/applications` — create application (route lead to partner)
- [ ] Multi-partner routing (1 lead → multiple applications)
- [ ] Partner notification on new lead assignment
- [ ] Rate limiting per partner

### Partner Portal Pages
- [ ] `/admin/partners` — Partner management
- [ ] `/admin/partners/[id]` — Partner detail + performance
- [ ] Partner lead inbox (admin view)

---

## Sprint 4: Application Status Tracking

### Status Updates
- [ ] `PUT /api/applications/[id]` — update application status
- [ ] `POST /api/webhooks/partner` — receive partner webhook callbacks
- [ ] Webhook signature verification
- [ ] `app_updates` table: store every status change

### Timeline UI
- [ ] `ApplicationTimeline` component — visual status progression
- [ ] Real-time updates via Supabase Realtime subscription
- [ ] `/applications` — Application list
- [ ] `/applications/[id]` — Application detail + timeline

---

## Sprint 5: Notifications

### Email Notifications
- [ ] Setup Resend (or SendGrid) for transactional email
- [ ] Email templates: qualification result, application update, approval/denial
- [ ] `lib/notifications/email.ts` — send email utility

### SMS Notifications
- [ ] Setup Twilio for SMS
- [ ] SMS for critical updates: approval, denial
- [ ] `lib/notifications/sms.ts` — send SMS utility

### In-App Notifications
- [ ] `notifications` table subscription
- [ ] Notification bell in dashboard nav
- [ ] Mark as read functionality
- [ ] `/settings/notifications` — notification preferences

---

## Sprint 6: Admin Panel

### Admin Dashboard
- [ ] `/admin` — KPI overview (leads, conversions, revenue)
- [ ] Lead management table (all leads, filter, sort, search)
- [ ] Manual lead routing UI
- [ ] Decision override (approve/reject manually)

### User Management
- [ ] `/admin/users` — User list + role management
- [ ] User role assignment: customer / partner / admin
- [ ] Account suspension

### Analytics
- [ ] Conversion funnel chart (Submitted → Approved)
- [ ] Partner performance metrics
- [ ] Revenue tracking
- [ ] Export to CSV/Excel

### Compliance
- [ ] `/admin/compliance` — Audit log viewer
- [ ] PDPA data request handling
- [ ] Data deletion workflow

---

## Sprint 7: Launch Preparation

### Performance
- [ ] Run `npm run build` — fix all TypeScript errors
- [ ] Lighthouse audit — target: 90+ on all metrics
- [ ] Database query optimization (add indexes)
- [ ] Image optimization

### Security
- [ ] Run `/security-review`
- [ ] API rate limiting
- [ ] CSRF protection
- [ ] Input sanitization audit

### Deployment
- [ ] Push to GitHub (`mani-happy` repo)
- [ ] Connect Vercel to GitHub repo
- [ ] Set all env vars in Vercel
- [ ] Test production build
- [ ] Configure custom domain

### Testing
- [ ] Manual test: full lead submission flow
- [ ] Manual test: partner routing
- [ ] Manual test: status tracking + notifications
- [ ] Manual test: admin panel

---

## Backlog (Future)

- [ ] OCR for document verification
- [ ] Credit bureau API integration
- [ ] Partner API direct integration (instead of manual webhook)
- [ ] Mobile app (React Native)
- [ ] LINE notification channel
- [ ] Multi-language support (TH/EN)
- [ ] Advanced analytics (cohort analysis, LTV)
- [ ] A/B testing for lead form
