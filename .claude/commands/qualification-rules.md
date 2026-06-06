---
name: qualification-rules
description: สร้าง lead qualification และ scoring rules สำหรับผลิตภัณฑ์การเงิน
---

# Qualification Rules Designer

สร้าง qualification rules สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Hard Filters (Auto-Reject)
รายการ criteria ที่ถ้าไม่ผ่าน → reject ทันที ไม่ต้อง score

### 2. Scoring Factors
| Factor | Max Points | Scoring Logic |
|---|---|---|
| factor_name | xx | คำอธิบาย |

### 3. Score Thresholds
- `qualified`: score ≥ X
- `manual_review`: Y ≤ score < X
- `rejected`: score < Y

### 4. TypeScript Implementation
```typescript
// lib/leads/scoring.ts
export function score_product_name(answers: ProductAnswers): number {
  // implementation
}

export const PRODUCT_THRESHOLDS = {
  qualified: 65,
  manual_review: 50,
  rejected: 0,
}
```

### 5. Test Cases
3–5 example leads พร้อม expected score และ result

### 6. Edge Cases
Scenarios ที่ต้องระวัง + วิธี handle
