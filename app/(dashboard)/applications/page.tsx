import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: 'Application | Mani Happy',
}

export default async function ApplicationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: applications } = await supabase
    .from('applications')
    .select(`
      id, status, created_at, updated_at,
      leads!inner(user_id, product_type),
      organizations(name, type, logo_url)
    `)
    .eq('leads.user_id', user?.id)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Application ของฉัน</h1>
        <p className="mt-1 text-sm text-gray-500">
          ติดตามสถานะการพิจารณาจากสถาบันการเงิน
        </p>
      </div>

      {!applications?.length ? (
        <div className="bg-white rounded-xl border border-gray-200 px-6 py-16 text-center">
          <p className="text-gray-500 text-sm">ยังไม่มี Application</p>
          <p className="text-gray-400 text-xs mt-1">
            Application จะถูกสร้างโดยอัตโนมัติเมื่อ Lead ของคุณผ่านการคัดกรอง
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app: unknown) => {
            const a = app as {
              id: string
              status: string
              created_at: string
              organizations: { name: string; type: string } | null
            }
            return (
              <div key={a.id} className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">
                      {a.organizations?.name ?? 'พันธมิตร'}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(a.created_at).toLocaleDateString('th-TH', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      })}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {a.status}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
