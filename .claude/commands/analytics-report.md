---
name: analytics-report
description: สร้าง analytics report specification และ Supabase queries
---

# Analytics Report Designer

สร้าง analytics spec สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Metric Definition
- ชื่อ metric
- คำอธิบาย (business meaning)
- สูตรคำนวณ
- Dimensions (breakdown by: date, product_type, partner, etc.)

### 2. Supabase Query
```sql
SELECT
  date_trunc('day', created_at) as date,
  COUNT(*) as total,
  -- aggregations
FROM leads
WHERE created_at >= NOW() - INTERVAL '30 days'
GROUP BY 1
ORDER BY 1
```

### 3. TypeScript Data Fetching
```typescript
// lib/analytics/queries.ts
export async function getMetricData(
  from: Date,
  to: Date
): Promise<MetricData[]> {
  const supabase = await createClient()
  // query
}
```

### 4. Chart Component
- Chart type (Bar, Line, Pie, Funnel)
- Recharts implementation outline
- Color scheme

### 5. Dashboard Integration
- หน้าที่ display metric นี้
- Position ใน layout
- Update frequency

### 6. Export Format
- CSV column names
- Data formatting rules
