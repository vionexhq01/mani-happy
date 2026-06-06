# Lead Qualification Engine — Skill

## Purpose
ออกแบบและ implement lead scoring algorithm และ qualification rules สำหรับผลิตภัณฑ์การเงินแต่ละประเภท

## Scoring Model (0–100)

### Weight Distribution
| Factor | Weight | Description |
|---|---|---|
| Monthly Income | 30% | ≥50k = 30pts, ≥30k = 20pts, ≥15k = 10pts |
| Employment Status | 20% | Permanent = 20, Contract = 15, Self = 10, Unemployed = 0 |
| Debt-to-Income Ratio | 25% | <30% = 25, <50% = 15, <70% = 5, ≥70% = 0 |
| Age | 10% | 25–55 = 10, 20–24 or 56–60 = 6, other = 0 |
| Existing Credit | 15% | No default = 15, Minor = 8, Major default = 0 |

### Qualification Thresholds
```typescript
const THRESHOLDS = {
  personal_loan:  { min: 50, auto_reject: 30 },
  home_loan:      { min: 65, auto_reject: 45 },
  car_loan:       { min: 55, auto_reject: 35 },
  credit_card:    { min: 45, auto_reject: 25 },
  life_insurance: { min: 40, auto_reject: 20 },
  health_insurance:{ min: 35, auto_reject: 15 },
}
```

## Implementation Pattern
```typescript
// lib/leads/scoring.ts
export function scoreLead(answers: LeadAnswers): number {
  let score = 0
  score += scoreIncome(answers.monthly_income)
  score += scoreEmployment(answers.employment_status)
  score += scoreDebtRatio(answers.monthly_debt / answers.monthly_income)
  score += scoreAge(answers.age)
  score += scoreCreditHistory(answers.has_default)
  return Math.min(100, Math.max(0, score))
}

export function qualifyLead(score: number, productType: ProductType): QualificationResult {
  const threshold = THRESHOLDS[productType]
  if (score < threshold.auto_reject) return { status: 'rejected', reason: 'score_too_low' }
  if (score < threshold.min) return { status: 'manual_review', reason: 'borderline' }
  return { status: 'qualified' }
}
```

## How to Use
> "ออกแบบ qualification rules สำหรับ home loan — ใช้ lead-qualification-engine skill"
> "เพิ่ม factor ใหม่ใน scoring: property value — ใช้ lead-qualification-engine skill"
