import type { ProductType, LeadStatus } from '@/types/lead'

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  personal_loan:    'สินเชื่อบุคคล',
  home_loan:        'สินเชื่อบ้าน',
  car_loan:         'สินเชื่อรถยนต์',
  credit_card:      'บัตรเครดิต',
  life_insurance:   'ประกันชีวิต',
  health_insurance: 'ประกันสุขภาพ',
  motor_insurance:  'ประกันรถยนต์',
}

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  submitted:  'รับข้อมูลแล้ว',
  screening:  'อยู่ระหว่างการคัดกรอง',
  qualified:  'ผ่านการคัดกรอง',
  rejected:   'ไม่ผ่านเกณฑ์',
  routed:     'ส่งให้พันธมิตรแล้ว',
  pending:    'รอผลการพิจารณา',
  approved:   'ได้รับการอนุมัติ',
  denied:     'ไม่ได้รับการอนุมัติ',
  notified:   'แจ้งผลแล้ว',
  expired:    'หมดอายุ',
}

export const LEAD_STATUS_COLORS: Record<LeadStatus, string> = {
  submitted:  'bg-blue-100 text-blue-800',
  screening:  'bg-yellow-100 text-yellow-800',
  qualified:  'bg-cyan-100 text-cyan-800',
  rejected:   'bg-red-100 text-red-800',
  routed:     'bg-purple-100 text-purple-800',
  pending:    'bg-orange-100 text-orange-800',
  approved:   'bg-green-100 text-green-800',
  denied:     'bg-red-100 text-red-800',
  notified:   'bg-gray-100 text-gray-800',
  expired:    'bg-gray-100 text-gray-500',
}

export const EMPLOYMENT_STATUS_LABELS = {
  permanent:      'พนักงานประจำ',
  contract:       'พนักงานสัญญาจ้าง',
  self_employed:  'อาชีพอิสระ',
  business_owner: 'เจ้าของธุรกิจ',
  retired:        'เกษียณอายุ',
  unemployed:     'ไม่มีรายได้ประจำ',
}
