import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mani Happy — แพลตฟอร์มสินเชื่อและประกันออนไลน์',
  description: 'ยื่นขอสินเชื่อ ประกัน และผลิตภัณฑ์การเงิน ผ่านระบบคัดกรองอัตโนมัติ ส่งตรงถึงสถาบันการเงินที่เหมาะสม',
}

const PRODUCTS = [
  { icon: '🏦', label: 'สินเชื่อบุคคล', desc: 'วงเงินสูงสุด 5 เท่าของรายได้' },
  { icon: '🏠', label: 'สินเชื่อบ้าน', desc: 'อัตราดอกเบี้ยพิเศษจากธนาคารชั้นนำ' },
  { icon: '🚗', label: 'สินเชื่อรถ', desc: 'อนุมัติเร็ว ไม่ต้องมีคนค้ำ' },
  { icon: '💳', label: 'บัตรเครดิต', desc: 'เปรียบเทียบโปรโมชั่นจากหลายธนาคาร' },
  { icon: '🛡️', label: 'ประกันชีวิต', desc: 'คุ้มครองครอบครัว เบี้ยเริ่มต้น 500 บาท/เดือน' },
  { icon: '❤️', label: 'ประกันสุขภาพ', desc: 'ครอบคลุมทุกการรักษา ไม่มีข้อยกเว้น' },
]

const STEPS = [
  { step: '01', title: 'กรอกข้อมูล', desc: 'ใช้เวลาเพียง 5 นาที กรอกข้อมูลทางการเงินและความต้องการ' },
  { step: '02', title: 'คัดกรองอัตโนมัติ', desc: 'ระบบประเมินคุณสมบัติและจับคู่กับสถาบันการเงินที่เหมาะสม' },
  { step: '03', title: 'ติดตามสถานะ', desc: 'ดูความคืบหน้าแบบ Real-time พร้อมรับแจ้งเตือนทุกขั้นตอน' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">Mani Happy</span>
          <div className="flex items-center gap-4">
            <a href="/login" className="text-sm text-gray-600 hover:text-gray-900">
              เข้าสู่ระบบ
            </a>
            <a
              href="/signup"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              สมัครฟรี
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24 text-center bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            สินเชื่อและประกัน
            <br />
            <span className="text-blue-600">ที่ใช่ สำหรับคุณ</span>
          </h1>
          <p className="mt-6 text-lg text-gray-500 max-w-xl mx-auto">
            ยื่นครั้งเดียว ส่งหลายธนาคาร ติดตามสถานะแบบ Real-time
            พร้อมแจ้งผลทันที
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="/signup"
              className="px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
            >
              เริ่มต้นฟรี
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
            >
              ดูวิธีการ
            </a>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">
            ผลิตภัณฑ์การเงินที่เรารองรับ
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {PRODUCTS.map((p) => (
              <div key={p.label} className="p-6 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all">
                <div className="text-3xl mb-3">{p.icon}</div>
                <p className="font-semibold text-gray-900">{p.label}</p>
                <p className="mt-1 text-sm text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">
            ง่ายแค่ 3 ขั้นตอน
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900">พร้อมเริ่มต้นแล้วหรือยัง?</h2>
          <p className="mt-3 text-gray-500">สมัครฟรี ไม่มีค่าใช้จ่าย ไม่ผูกมัด</p>
          <a
            href="/signup"
            className="mt-6 inline-block px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors"
          >
            สมัครสมาชิกฟรี
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Mani Happy. สงวนลิขสิทธิ์ทุกประการ
      </footer>
    </div>
  )
}
