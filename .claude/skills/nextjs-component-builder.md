# Next.js Component Builder — Skill

## Purpose
สร้าง Next.js 16 App Router components ตาม best practices — Server Components, Client Components, Server Actions

## Decision Framework

### Use Server Component when:
- Data fetching จาก Supabase
- No interactivity (no useState, useEffect, event handlers)
- SEO-important content
- Default choice

### Use Client Component (`'use client'`) when:
- useState, useEffect, useContext
- Event handlers (onClick, onChange)
- Browser APIs (localStorage, window)
- Real-time subscriptions

### Use Server Action (`'use server'`) when:
- Form submission
- Data mutations (create, update, delete)
- ต้องการ revalidatePath/revalidateTag

## Server Component Pattern (Data Fetching)
```typescript
// app/(dashboard)/leads/page.tsx
import { createClient } from '@/lib/supabase/server'

export default async function LeadsPage() {
  const supabase = await createClient()
  const { data: leads } = await supabase
    .from('leads')
    .select('id, product_type, status, created_at')
    .order('created_at', { ascending: false })

  return <LeadTable leads={leads ?? []} />
}
```

## Client Component Pattern (Interactive)
```typescript
// components/leads/LeadStatusBadge.tsx
'use client'

const STATUS_CONFIG = {
  submitted:  { label: 'รับข้อมูลแล้ว', color: 'bg-blue-100 text-blue-800' },
  qualified:  { label: 'ผ่านการคัดกรอง', color: 'bg-green-100 text-green-800' },
  rejected:   { label: 'ไม่ผ่านเกณฑ์', color: 'bg-red-100 text-red-800' },
  approved:   { label: 'อนุมัติแล้ว', color: 'bg-emerald-100 text-emerald-800' },
}

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  const config = STATUS_CONFIG[status]
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  )
}
```

## Server Action Pattern (Form Submission)
```typescript
// app/(dashboard)/leads/new/_actions/createLead.ts
'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { leadSchema } from '@/lib/utils/validation'

export async function createLead(formData: unknown) {
  const validated = leadSchema.safeParse(formData)
  if (!validated.success) return { error: validated.error.flatten() }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase.from('leads').insert({
    user_id: user.id,
    ...validated.data
  })

  if (error) return { error: error.message }
  revalidatePath('/leads')
  return { success: true }
}
```

## How to Use
> "สร้าง ApplicationTimeline component — ใช้ nextjs-component-builder skill"
> "ออกแบบ DashboardNav สำหรับ customer role — ใช้ nextjs-component-builder skill"
