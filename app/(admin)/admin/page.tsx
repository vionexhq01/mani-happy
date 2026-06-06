import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Admin Dashboard | Mani Happy',
}

export default async function AdminDashboardPage() {
  const supabase = await createClient()

  const [leadsResult, appsResult] = await Promise.all([
    supabase.from('leads').select('status', { count: 'exact' }),
    supabase.from('applications').select('status', { count: 'exact' }),
  ])

  const totalLeads = leadsResult.count ?? 0
  const totalApps = appsResult.count ?? 0
  const approved = appsResult.data?.filter((a) => a.status === 'approved').length ?? 0

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">ภาพรวม Platform</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Lead ทั้งหมด</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{totalLeads}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Application</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{totalApps}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">อนุมัติแล้ว</p>
          <p className="mt-1 text-3xl font-bold text-green-600">{approved}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm text-gray-500">Conversion Rate</p>
          <p className="mt-1 text-3xl font-bold text-blue-600">
            {totalLeads > 0 ? `${Math.round((approved / totalLeads) * 100)}%` : '—'}
          </p>
        </div>
      </div>
    </div>
  )
}
