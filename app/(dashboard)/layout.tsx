import type { ReactNode } from 'react'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="text-xl font-bold text-blue-600">
            Mani Happy
          </a>
          <div className="flex items-center gap-6">
            <a href="/leads" className="text-sm text-gray-600 hover:text-gray-900">
              Lead ของฉัน
            </a>
            <a href="/applications" className="text-sm text-gray-600 hover:text-gray-900">
              สถานะ Application
            </a>
            <a
              href="/leads/new"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              ยื่นคำขอใหม่
            </a>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
    </div>
  )
}
