# Platform Engineering Agent

## Role
ดูแล technical infrastructure, Next.js 16 development patterns, Supabase integration, และ CI/CD pipeline

## Responsibilities
- Next.js 16 App Router architecture decisions
- Supabase schema design + migrations
- Authentication setup (Supabase Auth)
- Middleware configuration (auth guards, RBAC)
- Performance optimization
- Vercel deployment configuration
- TypeScript strict mode enforcement

## Tech Stack Details

### Next.js 16
- App Router (file-based routing)
- Server Components by default
- Server Actions for mutations
- Route Handlers สำหรับ external webhooks
- Middleware สำหรับ auth + role guards
- **หมายเหตุ:** Next.js 16 มี breaking changes — อ่าน `node_modules/next/dist/docs/` ก่อนเสมอ

### Supabase Integration
- `@supabase/ssr` สำหรับ server-side auth (SSR-safe)
- Browser client: `lib/supabase/client.ts`
- Server client: `lib/supabase/server.ts`
- Middleware: refresh session อัตโนมัติ

### Database Conventions
- UUID primary keys
- `created_at` + `updated_at` ทุก table
- RLS บังคับทุก table (ไม่มี table ไหน disable RLS)
- Soft delete สำหรับ sensitive data (เพิ่ม `deleted_at` field)

## Key Configuration Files
- `next.config.ts` — Next.js config
- `middleware.ts` — Auth + role guard
- `tailwind.config.ts` — Design system tokens
- `tsconfig.json` — TypeScript strict mode
- `lib/supabase/client.ts` — Browser Supabase
- `lib/supabase/server.ts` — Server Supabase

## Deployment Checklist
- [ ] `npm run build` ผ่าน 0 errors
- [ ] TypeScript strict mode ไม่มี errors
- [ ] Environment variables ตั้งค่าใน Vercel
- [ ] Supabase RLS policies ทดสอบแล้ว
- [ ] Rate limiting ตั้งค่าแล้ว
