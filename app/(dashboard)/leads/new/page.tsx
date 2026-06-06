import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ยื่นคำขอใหม่ | Mani Happy',
}

export default function NewLeadPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <a href="/leads" className="text-sm text-blue-600 hover:underline">
          ← กลับ
        </a>
        <h1 className="mt-4 text-2xl font-bold text-gray-900">ยื่นคำขอผลิตภัณฑ์การเงิน</h1>
        <p className="mt-1 text-sm text-gray-500">
          กรอกข้อมูลเพื่อให้เราจับคู่กับสถาบันการเงินที่เหมาะสมกับคุณ
        </p>
      </div>

      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-2">
        {['ข้อมูลส่วนตัว', 'ข้อมูลการเงิน', 'ความต้องการ', 'ยืนยัน'].map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              i === 0 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
            }`}>
              {i + 1}
            </div>
            <span className={`text-sm ${i === 0 ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
              {step}
            </span>
            {i < 3 && <div className="w-8 h-px bg-gray-200 mx-1" />}
          </div>
        ))}
      </div>

      {/* LeadQualificationForm will be mounted here (Client Component) */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-sm text-gray-500 text-center py-8">
          Lead Qualification Form — จะสร้างใน Sprint 1
        </p>
      </div>
    </div>
  )
}
