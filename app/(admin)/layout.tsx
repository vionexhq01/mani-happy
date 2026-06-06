import type { ReactNode } from 'react'

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-900 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="text-white font-bold">Mani Happy Admin</span>
            <a href="/admin" className="text-gray-300 hover:text-white text-sm">Dashboard</a>
            <a href="/admin/leads" className="text-gray-300 hover:text-white text-sm">Leads</a>
            <a href="/admin/partners" className="text-gray-300 hover:text-white text-sm">Partners</a>
            <a href="/admin/users" className="text-gray-300 hover:text-white text-sm">Users</a>
          </div>
          <a href="/leads" className="text-gray-300 hover:text-white text-sm">
            ← Customer View
          </a>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
    </div>
  )
}
