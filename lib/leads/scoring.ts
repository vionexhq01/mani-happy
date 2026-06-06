import type { ProductType, QualificationResult } from '@/types/lead'

type ScoringInput = {
  monthly_income: number
  monthly_debt: number
  monthly_expenses: number
  employment_status: string
  date_of_birth: string
  has_default?: boolean
}

const THRESHOLDS: Record<ProductType, { min: number; auto_reject: number }> = {
  personal_loan:    { min: 50, auto_reject: 30 },
  home_loan:        { min: 65, auto_reject: 45 },
  car_loan:         { min: 55, auto_reject: 35 },
  credit_card:      { min: 45, auto_reject: 25 },
  life_insurance:   { min: 40, auto_reject: 20 },
  health_insurance: { min: 35, auto_reject: 15 },
  motor_insurance:  { min: 30, auto_reject: 10 },
}

function scoreIncome(income: number): number {
  if (income >= 50000) return 30
  if (income >= 30000) return 20
  if (income >= 15000) return 10
  return 0
}

function scoreEmployment(status: string): number {
  const scores: Record<string, number> = {
    permanent:      20,
    business_owner: 18,
    contract:       15,
    self_employed:  10,
    retired:        8,
    unemployed:     0,
  }
  return scores[status] ?? 0
}

function scoreDebtRatio(debtRatio: number): number {
  if (debtRatio < 0.3) return 25
  if (debtRatio < 0.5) return 15
  if (debtRatio < 0.7) return 5
  return 0
}

function scoreAge(dob: string): number {
  const age = new Date().getFullYear() - new Date(dob).getFullYear()
  if (age >= 25 && age <= 55) return 10
  if ((age >= 20 && age < 25) || (age > 55 && age <= 60)) return 6
  return 0
}

function scoreCreditHistory(hasDefault: boolean): number {
  return hasDefault ? 0 : 15
}

export function calculateLeadScore(input: ScoringInput): number {
  const debtRatio = input.monthly_debt / Math.max(input.monthly_income, 1)
  const score =
    scoreIncome(input.monthly_income) +
    scoreEmployment(input.employment_status) +
    scoreDebtRatio(debtRatio) +
    scoreAge(input.date_of_birth) +
    scoreCreditHistory(input.has_default ?? false)

  return Math.min(100, Math.max(0, score))
}

export function qualifyLead(score: number, productType: ProductType): QualificationResult {
  const threshold = THRESHOLDS[productType]

  if (score < threshold.auto_reject) {
    return { status: 'rejected', score, reason: 'score_too_low' }
  }

  if (score < threshold.min) {
    return { status: 'manual_review', score, reason: 'borderline_score' }
  }

  return { status: 'qualified', score }
}
