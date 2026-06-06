import { z } from 'zod'

export const personalInfoSchema = z.object({
  first_name: z.string().min(2, 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร'),
  last_name: z.string().min(2, 'นามสกุลต้องมีอย่างน้อย 2 ตัวอักษร'),
  email: z.string().email('รูปแบบอีเมลไม่ถูกต้อง'),
  phone: z.string().regex(/^0[0-9]{9}$/, 'เบอร์โทรต้องเป็นตัวเลข 10 หลัก เริ่มด้วย 0'),
  date_of_birth: z.string().min(1, 'กรุณาระบุวันเกิด'),
})

export const financialInfoSchema = z.object({
  employment_status: z.enum([
    'permanent', 'contract', 'self_employed',
    'business_owner', 'retired', 'unemployed',
  ], { errorMap: () => ({ message: 'กรุณาเลือกสถานะการจ้างงาน' }) }),
  monthly_income: z.number({ invalid_type_error: 'กรุณาระบุรายได้' })
    .min(0, 'รายได้ต้องไม่ติดลบ'),
  monthly_expenses: z.number({ invalid_type_error: 'กรุณาระบุค่าใช้จ่าย' })
    .min(0, 'ค่าใช้จ่ายต้องไม่ติดลบ'),
  monthly_debt: z.number({ invalid_type_error: 'กรุณาระบุภาระหนี้' })
    .min(0, 'ภาระหนี้ต้องไม่ติดลบ'),
})

export const productNeedsSchema = z.object({
  product_type: z.enum([
    'personal_loan', 'home_loan', 'car_loan', 'credit_card',
    'life_insurance', 'health_insurance', 'motor_insurance',
  ], { errorMap: () => ({ message: 'กรุณาเลือกประเภทผลิตภัณฑ์' }) }),
  requested_amount: z.number().optional(),
  loan_term_months: z.number().optional(),
})

export const consentSchema = z.object({
  pdpa_consent: z.literal(true, {
    errorMap: () => ({ message: 'กรุณายอมรับนโยบายความเป็นส่วนตัว' }),
  }),
  data_sharing_consent: z.literal(true, {
    errorMap: () => ({ message: 'กรุณายอมรับการแบ่งปันข้อมูลกับพันธมิตร' }),
  }),
})

export const fullLeadSchema = personalInfoSchema
  .merge(financialInfoSchema)
  .merge(productNeedsSchema)
  .merge(consentSchema)

export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>
export type FinancialInfoFormData = z.infer<typeof financialInfoSchema>
export type ProductNeedsFormData = z.infer<typeof productNeedsSchema>
export type FullLeadFormData = z.infer<typeof fullLeadSchema>
