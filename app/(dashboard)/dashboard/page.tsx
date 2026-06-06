import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { LEAD_STATUS_LABELS, LEAD_STATUS_COLORS, PRODUCT_TYPE_LABELS } from '@/lib/utils/constants'

export const metadata: Metadata = {
  title: 'Dashboard | Mani Happy',
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: leads } = await supabase
    .from('leads')
    .select('id, product_type, status, qualification_score, created_at')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">ติดตาม Lead และ Application ของคุณ</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Lead ทั้งหมด</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{leads?.length ?? 0}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">อยู่ระหว่างดำเนินการ</p>
          <p className="mt-1 text-3xl font-bold text-yellow-600">
            {leads?.filter((l) => !['approved', 'denied', 'rejected', 'expired'].includes(l.status)).length ?? 0}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">ได้รับการอนุมัติ</p>
          <p className="mt-1 text-3xl font-bold text-green-600">
            {leads?.filter((l) => l.status === 'approved').length ?? 0}
          </p>
        </div>
      </div>

      {/* Recent leads */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Lead ล่าสุด</h2>
          <a href="/leads/new" className="text-sm text-blue-600 hover:underline">
            ยื่นคำขอใหม่ →
          </a>
        </div>

        {!leads?.length ? (
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500 text-sm">ยังไม่มี Lead — เริ่มต้นยื่นคำขอได้เลย</p>
            <a
              href="/leads/new"
              className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              ยื่นคำขอ
            </a>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {leads.map((lead) => (
              <a
                key={lead.id}
                href={`/leads/${lead.id}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {PRODUCT_TYPE_LABELS[lead.product_type as keyof typeof PRODUCT_TYPE_LABELS] ?? lead.product_type}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(lead.created_at).toLocaleDateString('th-TH', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${LEAD_STATUS_COLORS[lead.status as keyof typeof LEAD_STATUS_COLORS]}`}>
                  {LEAD_STATUS_LABELS[lead.status as keyof typeof LEAD_STATUS_LABELS] ?? lead.status}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
