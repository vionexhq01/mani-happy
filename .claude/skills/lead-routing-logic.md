# Lead Routing Logic — Skill

## Purpose
ออกแบบ business rules สำหรับ matching leads กับ partners ที่เหมาะสม

## Routing Algorithm

```typescript
// lib/leads/routing.ts
export async function routeLead(lead: Lead): Promise<Organization[]> {
  const supabase = await createClient()
  
  // 1. Find eligible partners
  const { data: partners } = await supabase
    .from('organizations')
    .select('*')
    .eq('active', true)
    .contains('product_types', [lead.product_type])
    .lte('min_score', lead.qualification_score)
    .gte('max_score', lead.qualification_score)

  if (!partners?.length) return []

  // 2. Apply additional filters
  const eligible = partners.filter(p => 
    p.regions.includes(lead.province) &&
    !hasRecentApplication(lead.id, p.id)  // no duplicate within 30 days
  )

  // 3. Sort by priority (revenue share, capacity)
  return eligible.sort((a, b) => b.priority - a.priority).slice(0, 3) // max 3 partners
}
```

## Partner Matching Criteria
| Criterion | Description |
|---|---|
| `product_types` | Partner รับ product ประเภทนี้หรือไม่ |
| `min_score` / `max_score` | Score range ที่ partner รับ |
| `regions` | จังหวัด/เขตที่ partner ให้บริการ |
| `daily_capacity` | จำนวน leads ต่อวันที่รับได้ |
| `active` | Partner ยังเปิดรับ leads อยู่หรือไม่ |

## Anti-Duplication Rules
- ไม่ส่ง lead เดิมให้ partner เดิมภายใน 30 วัน
- ไม่ส่งหลัง `denied` ให้ partner เดิม (ตลอดกาล ต่างกันกับ rejected ที่มีระยะเวลา)
- Max 3 partners ต่อ lead (ป้องกัน spam)

## Revenue Share Model
```typescript
type PartnerCommission = {
  on_qualified: number  // commission เมื่อ lead qualified (฿50–200)
  on_approved: number   // commission เมื่อ partner approve (฿500–5000)
  product_type: ProductType
}
```

## How to Use
> "ออกแบบ routing rules สำหรับ credit card leads — ใช้ lead-routing-logic skill"
> "เพิ่ม capacity limit ใน routing algorithm — ใช้ lead-routing-logic skill"
