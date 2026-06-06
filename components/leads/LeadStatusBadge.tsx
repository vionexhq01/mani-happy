'use client'

import { LEAD_STATUS_LABELS, LEAD_STATUS_COLORS } from '@/lib/utils/constants'
import type { LeadStatus } from '@/types/lead'

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${LEAD_STATUS_COLORS[status]}`}>
      {LEAD_STATUS_LABELS[status]}
    </span>
  )
}
