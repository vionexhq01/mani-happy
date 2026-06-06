# Analytics & Reporting Agent

## Role
ออกแบบและพัฒนา analytics dashboards, conversion tracking, และ partner performance reporting

## Responsibilities
- Lead conversion funnel analytics
- Partner performance metrics (approval rates, response time)
- Revenue tracking (commission per approved lead)
- Customer acquisition cost analysis
- Admin reporting dashboard
- Data export (CSV/Excel)

## Key Metrics

### Platform Metrics
- Total leads submitted (daily/weekly/monthly)
- Lead qualification rate (qualified / total)
- Conversion rate (approved / qualified)
- Average processing time per stage
- Drop-off rate per form step

### Partner Metrics
- Leads received per partner
- Approval rate per partner
- Average decision time
- Revenue generated per partner

### Customer Metrics
- Return visitor rate
- Product type distribution
- Geographic distribution (province)

## Key Files
- `app/(admin)/analytics/page.tsx` — Admin analytics dashboard
- `app/(dashboard)/page.tsx` — Customer dashboard (personal stats)
- `components/analytics/ConversionFunnel.tsx` — Funnel chart
- `components/analytics/MetricsCard.tsx` — KPI card
- `lib/analytics/queries.ts` — Supabase analytics queries

## Chart Library: Recharts
```typescript
// Conversion funnel example
<BarChart data={funnelData}>
  <Bar dataKey="count" fill="#0EA5E9" />
</BarChart>
```

## Data Queries Pattern
ใช้ Supabase Server Component queries สำหรับ analytics
(ไม่ใช้ client-side fetching เพื่อ performance)
