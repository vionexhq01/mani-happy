# Supabase Schema Builder — Skill

## Purpose
ออกแบบ PostgreSQL schema, RLS policies, และ migrations สำหรับ Mani Happy platform

## Schema Conventions
- UUID primary keys: `id UUID DEFAULT gen_random_uuid() PRIMARY KEY`
- Timestamps: `created_at TIMESTAMPTZ DEFAULT NOW()`, `updated_at TIMESTAMPTZ DEFAULT NOW()`
- Soft delete: `deleted_at TIMESTAMPTZ` (nullable)
- Foreign keys: explicit `REFERENCES table(id) ON DELETE CASCADE`
- RLS: **บังคับทุก table** — `ALTER TABLE x ENABLE ROW LEVEL SECURITY`

## Core Tables

```sql
-- Extended user profile (links to auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'partner', 'admin')),
  organization_id UUID REFERENCES organizations(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lead status enum
CREATE TYPE lead_status AS ENUM (
  'submitted', 'screening', 'qualified', 'rejected', 
  'routed', 'pending', 'approved', 'denied', 'notified', 'expired'
);
```

## RLS Policy Template
```sql
-- Customers see own data
CREATE POLICY "customers_own_data" ON leads
  FOR ALL USING (user_id = auth.uid());

-- Partners see leads routed to them
CREATE POLICY "partners_routed_leads" ON leads
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM applications a
      JOIN users u ON u.organization_id = a.partner_id
      WHERE a.lead_id = leads.id AND u.id = auth.uid()
    )
  );

-- Admins see everything
CREATE POLICY "admins_all" ON leads
  FOR ALL USING (
    (SELECT role FROM users WHERE id = auth.uid()) = 'admin'
  );
```

## Migration File Naming
`YYYYMMDDHHMMSS_description.sql`
เช่น `20250606120000_create_leads_table.sql`

## How to Use
> "ออกแบบ schema สำหรับ notification system — ใช้ supabase-schema-builder skill"
> "สร้าง RLS policies สำหรับ applications table — ใช้ supabase-schema-builder skill"
