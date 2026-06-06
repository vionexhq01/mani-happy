import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { LEAD_STATUS_LABELS, LEAD_STATUS_COLORS, PRODUCT_TYPE_LABELS } from '@/lib/utils/constants'

export const metadata: Metadata = {
  title: 'Lead ของฉัน | Mani Happy',
}

export default async function LeadsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: leads } = await supabase
    .from('leads')
    .select('id, product_type, status, qualification_score, requested_amount, created_at')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lead ของฉัน</h1>
          <p className="mt-1 text-sm text-gray-500">
            {leads?.length ?? 0} รายการ
          </p>
        </div>
        <a
          href="/leads/new"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + ยื่นคำขอใหม่
        </a>
      </div>

      {!leads?.length ? (
        <div className="bg-white rounded-xl border border-gray-200 px-6 py-16 text-center">
          <p className="text-gray-500">ยังไม่มี Lead กรุณายื่นคำขอผลิตภัณฑ์การเงิน</p>
          <a
            href="/leads/new"
            className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
          >
            ยื่นคำขอ
          </a>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-left">
                <th className="px-6 py-3 font-medium text-gray-600">ผลิตภัณฑ์</th>
                <th className="px-6 py-3 font-medium text-gray-600">วงเงิน</th>
                <th className="px-6 py-3 font-medium text-gray-600">คะแนน</th>
                <th className="px-6 py-3 font-medium text-gray-600">สถานะ</th>
                <th className="px-6 py-3 font-medium text-gray-600">วันที่ยื่น</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => window.location.href = `/leads/${lead.id}`}
                >
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {PRODUCT_TYPE_LABELS[lead.product_type as keyof typeof PRODUCT_TYPE_LABELS] ?? lead.product_type}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {lead.requested_amount
                      ? `฿${lead.requested_amount.toLocaleString()}`
                      : '—'}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {lead.qualification_score}/100
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${LEAD_STATUS_COLORS[lead.status as keyof typeof LEAD_STATUS_COLORS]}`}>
                      {LEAD_STATUS_LABELS[lead.status as keyof typeof LEAD_STATUS_LABELS] ?? lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(lead.created_at).toLocaleDateString('th-TH')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
