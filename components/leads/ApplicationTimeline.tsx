'use client'

import type { ApplicationTimeline as TimelineItem } from '@/types/application'

const STATUS_ICONS: Record<string, string> = {
  pending:      '⏳',
  submitted:    '📤',
  under_review: '🔍',
  approved:     '✅',
  denied:       '❌',
  expired:      '⚠️',
  withdrawn:    '↩️',
}

export function ApplicationTimeline({ updates }: { updates: TimelineItem[] }) {
  if (!updates.length) {
    return (
      <p className="text-sm text-gray-400 text-center py-4">
        ยังไม่มีการอัพเดทสถานะ
      </p>
    )
  }

  return (
    <ol className="relative border-l border-gray-200 ml-4 space-y-6">
      {updates.map((update, i) => (
        <li key={update.id} className="ml-6">
          <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-gray-200 text-sm">
            {STATUS_ICONS[update.status] ?? '•'}
          </span>
          <div className={i === 0 ? 'font-medium' : ''}>
            <p className="text-sm text-gray-900">{update.label}</p>
            {update.description && (
              <p className="text-xs text-gray-500 mt-0.5">{update.description}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              {new Date(update.created_at).toLocaleDateString('th-TH', {
                year: 'numeric', month: 'long', day: 'numeric',
                hour: '2-digit', minute: '2-digit'
              })}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
