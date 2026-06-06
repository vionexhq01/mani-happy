import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mani Happy — แพลตฟอร์มสินเชื่อและประกันออนไลน์',
  description: 'ยื่นขอสินเชื่อ ประกัน และผลิตภัณฑ์การเงิน ผ่านระบบคัดกรองอัตโนมัติ ส่งตรงถึงสถาบันการเงินที่เหมาะสม',
}

/* ─── SVG Logo (reconstructed from brand asset) ─── */
function ManiHappyLogo({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      {/* Outer heart shape */}
      <path
        d="M50 87 C46 84, 14 65, 8 42 C4 26, 12 10, 26 8 C34 7, 43 11, 50 19 C57 11, 66 7, 74 8 C88 10, 96 26, 92 42 C86 65, 54 84, 50 87Z"
        fill="#E31B1B"
      />
      {/* Inner white heart outline (creates the double-heart "fold" effect) */}
      <path
        d="M50 80 C47 77, 20 61, 15 41 C12 28, 18 16, 27 14 C35 13, 43 17, 50 24 C57 17, 65 13, 73 14 C82 16, 88 28, 85 41 C80 61, 53 77, 50 80Z"
        fill="none"
        stroke="white"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Left eye (happy squint - upward arc) */}
      <path d="M33 38 Q37 32 41 38" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Right eye */}
      <path d="M59 38 Q63 32 67 38" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Smile */}
      <path d="M35 52 Q50 66 65 52" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
      {/* Chin checkmark / location pin at bottom */}
      <path d="M44 68 L50 75 L56 68" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ─── Data ───────────────────────────────────────── */
const PRODUCTS = [
  { icon: '🏦', label: 'สินเชื่อบุคคล', desc: 'วงเงินสูงสุด 5 เท่าของรายได้ อนุมัติ 24 ชม.', tag: 'ยอดนิยม', tagColor: 'bg-red-100 text-red-600' },
  { icon: '🏠', label: 'สินเชื่อบ้าน', desc: 'อัตราดอกเบี้ยพิเศษ MRR-1.5% จากธนาคารชั้นนำ', tag: '', tagColor: '' },
  { icon: '🚗', label: 'สินเชื่อรถยนต์', desc: 'ดอกเบี้ยเริ่ม 2.49% ไม่ต้องมีคนค้ำประกัน', tag: '', tagColor: '' },
  { icon: '💳', label: 'บัตรเครดิต', desc: 'เปรียบเทียบโปร Cash Back สูงสุด 10% ฟรีค่าธรรมเนียม', tag: 'ใหม่', tagColor: 'bg-blue-100 text-blue-600' },
  { icon: '🛡️', label: 'ประกันชีวิต', desc: 'คุ้มครองครอบครัว เบี้ยเริ่มต้น ฿500/เดือน', tag: '', tagColor: '' },
  { icon: '❤️', label: 'ประกันสุขภาพ', desc: 'IPD/OPD ไม่มีข้อยกเว้น รับทันทีทุกโรงพยาบาล', tag: '', tagColor: '' },
]

const PROMOTIONS = [
  {
    badge: '🎁 โปรพิเศษ',
    title: 'รับเงินคืน ฿500',
    desc: 'เมื่อยื่นขอสินเชื่อบุคคลสำเร็จครั้งแรก',
    expire: 'หมดเขต 30 มิ.ย. นี้',
    cta: 'รับสิทธิ์เลย',
    bg: 'from-red-500 to-rose-600',
    icon: '💰',
  },
  {
    badge: '⚡ อนุมัติเร็ว',
    title: 'ผ่านภายใน 15 นาที',
    desc: 'สินเชื่อรถยนต์ ไม่ต้องมีหลักประกัน ดอกเบี้ยพิเศษ',
    expire: 'จำนวนจำกัด 100 สิทธิ์',
    cta: 'สมัครด่วน',
    bg: 'from-orange-500 to-amber-500',
    icon: '🚗',
  },
  {
    badge: '🏆 แนะนำเพื่อน',
    title: 'รับ ฿300 ต่อคน',
    desc: 'แนะนำเพื่อนสมัคร รับ commission ทันที ไม่จำกัดจำนวน',
    expire: 'ตลอดปี 2568',
    cta: 'รับ Referral Code',
    bg: 'from-violet-500 to-purple-600',
    icon: '👥',
  },
]

const STATS = [
  { value: '50,000+', label: 'ลูกค้าที่ไว้วางใจ', icon: '👥' },
  { value: '94%', label: 'ความพึงพอใจ', icon: '⭐' },
  { value: '25+', label: 'สถาบันพันธมิตร', icon: '🏦' },
  { value: '฿2.3B+', label: 'วงเงินอนุมัติแล้ว', icon: '💰' },
]

const TESTIMONIALS = [
  {
    name: 'คุณสมศรี ใจดี',
    role: 'พนักงานบริษัท • กรุงเทพฯ',
    avatar: '👩',
    stars: 5,
    text: 'สมัครง่ายมาก กรอกข้อมูลแค่ 5 นาที ธนาคารโทรกลับในวันเดียวกัน ได้รับวงเงินตามที่ต้องการเลย ขอบคุณ Mani Happy มากค่ะ',
    product: 'สินเชื่อบุคคล ฿150,000',
  },
  {
    name: 'คุณวิชัย มั่งมี',
    role: 'เจ้าของธุรกิจ • เชียงใหม่',
    avatar: '👨',
    stars: 5,
    text: 'เปรียบเทียบหลายธนาคารได้ในที่เดียว ไม่ต้องไปยื่นทีละที่ ได้ดอกเบี้ยที่ถูกกว่าที่คาดไว้ ระบบติดตามสถานะ Real-time ดีมากครับ',
    product: 'สินเชื่อรถยนต์ ฿800,000',
  },
  {
    name: 'คุณนภาพร สุขใจ',
    role: 'ครูโรงเรียนรัฐ • ขอนแก่น',
    avatar: '👩‍🏫',
    stars: 5,
    text: 'ทีมงานให้คำแนะนำดีมาก ช่วยเลือกแผนประกันที่เหมาะกับงบประมาณ แจ้งผลรวดเร็ว ไม่ต้องกังวลเรื่องขั้นตอนยุ่งยากอีกต่อไปค่ะ',
    product: 'ประกันสุขภาพ',
  },
]

const PARTNERS = ['ธ.กสิกรไทย', 'ธ.ไทยพาณิชย์', 'ธ.กรุงเทพ', 'ธ.กรุงศรี', 'ธ.ทีเอ็มบี', 'AIA', 'เมืองไทย', 'กรุงไทย AXA', 'ธ.ออมสิน', 'ธ.อาคารสงเคราะห์']

const STEPS = [
  { num: '1', icon: '📋', title: 'กรอกข้อมูล 5 นาที', desc: 'ระบุข้อมูลส่วนตัวและความต้องการ ระบบนำทางทุกขั้นตอน' },
  { num: '2', icon: '⚡', title: 'AI คัดกรองอัตโนมัติ', desc: 'ประเมินคุณสมบัติและจับคู่กับสถาบันที่เหมาะสมที่สุด' },
  { num: '3', icon: '📲', title: 'รับผลทันที', desc: 'แจ้งเตือนทุก status เปลี่ยน ไม่ต้องโทรถาม ติดตามได้ 24/7' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ── TOP ANNOUNCEMENT BANNER ── */}
      <div className="bg-red-600 text-white text-center py-2.5 px-4 text-sm font-medium relative">
        <span className="mr-2">🎉</span>
        <strong>โปรพิเศษ!</strong> รับเงินคืน ฿500 เมื่อยื่นขอสินเชื่อสำเร็จครั้งแรก — สิ้นสุด 30 มิ.ย. นี้
        <a href="/signup" className="ml-3 underline underline-offset-2 hover:no-underline font-semibold">
          รับสิทธิ์เลย →
        </a>
      </div>

      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md nav-border animate-fade-in">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <ManiHappyLogo size={36} />
            <span className="font-bold text-lg text-gray-900 tracking-tight">Mani Happy</span>
          </a>

          {/* Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-500">
            <a href="#products" className="hover:text-red-600 transition-colors">ผลิตภัณฑ์</a>
            <a href="#promotions" className="hover:text-red-600 transition-colors flex items-center gap-1">
              โปรโมชั่น
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            </a>
            <a href="#how" className="hover:text-red-600 transition-colors">วิธีการ</a>
            <a href="#partners" className="hover:text-red-600 transition-colors">พันธมิตร</a>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a href="/login" className="btn-outline text-sm px-4 py-2 rounded-lg hidden sm:inline-flex">
              เข้าสู่ระบบ
            </a>
            <a href="/signup" className="btn-primary text-sm px-5 py-2 rounded-lg inline-flex items-center gap-1.5">
              สมัครฟรี
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        {/* BG pattern */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#E2E8F0 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.5 }} />
        <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-bl from-red-50 via-rose-50 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12">

          {/* Left Copy */}
          <div className="flex-1 max-w-lg">
            <div className="animate-fade-up delay-1 section-tag">
              <ManiHappyLogo size={16} />
              แพลตฟอร์มการเงินอันดับ 1 ของไทย
            </div>

            <h1 className="animate-fade-up delay-2 font-display text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.12] text-gray-900 mb-5">
              สินเชื่อ & ประกัน<br />
              <span className="text-red-600">ที่ใช่สำหรับคุณ</span><br />
              <span className="text-gray-400 text-3xl md:text-4xl font-normal">หาได้ที่นี่</span>
            </h1>

            <p className="animate-fade-up delay-3 text-slate-500 text-base md:text-lg leading-relaxed mb-8">
              ยื่นครั้งเดียว เปรียบเทียบ <strong className="text-gray-800">25+ สถาบันการเงิน</strong><br />
              รู้ผลใน 15 นาที แจ้งสถานะ Real-time ตลอด 24 ชม.
            </p>

            <div className="animate-fade-up delay-4 flex flex-col sm:flex-row gap-3 mb-8">
              <a href="/signup" className="btn-primary px-8 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2">
                เริ่มต้นฟรี — ใช้เวลา 5 นาที
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#how" className="btn-outline px-6 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M6.5 5.5L10.5 8l-4 2.5V5.5z" fill="currentColor"/>
                </svg>
                ดูวิธีการทำงาน
              </a>
            </div>

            {/* Social proof */}
            <div className="animate-fade-up delay-5 flex items-center gap-3">
              <div className="flex -space-x-2">
                {['#E31B1B','#3B82F6','#10B981','#F59E0B','#8B5CF6'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-bold"
                    style={{ background: c }}>
                    {['ส','ว','น','ก','ม'][i]}
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-500">
                <span className="font-bold text-gray-900">50,000+ คน</span> ไว้วางใจ Mani Happy
                <div className="flex gap-0.5 mt-0.5">
                  {'★★★★★'.split('').map((s, i) => <span key={i} className="text-amber-400 text-xs">{s}</span>)}
                  <span className="text-xs text-slate-400 ml-1">4.9/5</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Cards */}
          <div className="flex-1 relative h-[440px] w-full max-w-sm mx-auto">

            {/* Card A: Approval */}
            <div className="float-a hero-card absolute top-0 left-0 w-60 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-base">✅</div>
                <div>
                  <p className="text-xs text-slate-400">ธนาคารกสิกรไทย</p>
                  <p className="text-sm font-bold text-green-600">อนุมัติแล้ว!</p>
                </div>
                <span className="ml-auto text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-medium">2 min</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">฿150,000</div>
              <div className="text-xs text-slate-400 mt-0.5">สินเชื่อบุคคล • ดอกเบี้ย 12.9%/ปี</div>
              <div className="mt-3 prog-bar">
                <div className="prog-fill" style={{ width: '100%' }} />
              </div>
            </div>

            {/* Card B: Score */}
            <div className="float-b hero-card absolute top-6 right-0 w-52 p-5">
              <p className="text-xs text-slate-400 mb-2 flex items-center gap-1.5">📊 คะแนนคุณสมบัติ</p>
              <div className="flex items-end gap-1.5 mb-3">
                <span className="text-3xl font-bold text-red-600">78</span>
                <span className="text-slate-300 text-sm mb-1">/100</span>
                <span className="ml-auto text-xs bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full font-medium">ดี</span>
              </div>
              {[['รายได้','85%'],['ประวัติ','72%'],['DTI','68%']].map(([l,v]) => (
                <div key={l} className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs text-slate-400 w-12">{l}</span>
                  <div className="flex-1 prog-bar">
                    <div className="prog-fill" style={{ width: v, background:'linear-gradient(90deg,#F59E0B,#FBBF24)' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Card C: Partners */}
            <div className="float-c hero-card absolute bottom-16 left-4 w-56 p-5">
              <p className="text-xs text-slate-400 mb-3 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500 pulse-green" />
                กำลังพิจารณา 7 สถาบัน
              </p>
              <div className="flex gap-2 flex-wrap">
                {['K','SCB','BBL','KTB','TMB','GSB','+2'].map((n, i) => (
                  <div key={n} className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: ['#1A6E3C','#4A1B66','#004B93','#006B2F','#0080C6','#FF6600','#94A3B8'][i] }}>
                    {n}
                  </div>
                ))}
              </div>
            </div>

            {/* Card D: Notification */}
            <div className="hero-card absolute bottom-0 right-2 w-52 p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-sm flex-shrink-0">🔔</div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">ไทยพาณิชย์</p>
                  <p className="text-xs text-slate-400 mt-0.5">ต้องการเอกสารเพิ่มเติม</p>
                  <p className="text-xs text-slate-300 mt-1">5 นาทีที่แล้ว</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PARTNER MARQUEE ── */}
      <div id="partners" className="border-y border-gray-100 bg-gray-50 py-5 overflow-hidden">
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-400 bg-white border border-gray-200 rounded-xl px-5 py-2.5 shadow-sm hover:border-red-200 transition-colors">
                🏦 {name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <div key={s.label} className="text-center animate-fade-up" style={{ animationDelay: `${0.1*i}s` }}>
                <div className="text-3xl mb-1">{s.icon}</div>
                <div className="font-display text-2xl md:text-3xl font-bold text-red-600">{s.value}</div>
                <div className="text-xs text-slate-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMOTIONS BANNER ── */}
      <section id="promotions" className="bg-gray-50 py-16 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="section-tag">🔥 โปรโมชั่นพิเศษ</div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
                ข้อเสนอที่คุณ<span className="text-red-600">ไม่ควรพลาด</span>
              </h2>
            </div>
            <a href="/signup" className="hidden md:inline-flex text-sm text-red-600 font-semibold items-center gap-1 hover:gap-2 transition-all">
              ดูทั้งหมด <span>→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROMOTIONS.map((p, i) => (
              <div key={p.title} className={`promo-card animate-fade-up delay-${i+2}`}>
                {/* Gradient top */}
                <div className={`bg-gradient-to-r ${p.bg} p-6 text-white`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">{p.badge}</span>
                      <div className="text-4xl mt-4">{p.icon}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs bg-white/20 px-2 py-1 rounded-full">{p.expire}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mt-4">{p.title}</h3>
                </div>
                {/* Card body */}
                <div className="p-5">
                  <p className="text-sm text-slate-500 mb-4">{p.desc}</p>
                  <a href="/signup"
                    className="btn-primary text-sm px-5 py-2.5 rounded-xl w-full text-center block font-semibold">
                    {p.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="products" className="py-16 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 animate-fade-up">
            <div className="section-tag mx-auto">💼 ผลิตภัณฑ์ทั้งหมด</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
              ครอบคลุมทุกความต้องการ<br />
              <span className="text-red-600">ทางการเงินของคุณ</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCTS.map((p, i) => (
              <a
                key={p.label}
                href="/signup"
                className={`group card-hover rounded-2xl p-6 block animate-fade-up`}
                style={{ animationDelay: `${0.08*i}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-2xl border border-red-100 group-hover:bg-red-100 transition-colors">
                    {p.icon}
                  </div>
                  {p.tag && (
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${p.tagColor}`}>{p.tag}</span>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1.5 group-hover:text-red-600 transition-colors">{p.label}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-xs text-red-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  สมัครเลย <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="bg-gray-50 py-16 px-5 md:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-up">
            <div className="section-tag mx-auto">🗺️ ขั้นตอน</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
              ง่ายแค่ <span className="text-red-600">3 ขั้นตอน</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector lines */}
            <div className="hidden md:block absolute top-[52px] left-[calc(33.33%+8px)] right-[calc(33.33%+8px)] h-px"
              style={{ background: 'repeating-linear-gradient(90deg,#E31B1B 0,#E31B1B 8px,transparent 8px,transparent 16px)' }} />
            {STEPS.map((s, i) => (
              <div key={s.num}
                className={`bg-white rounded-2xl p-7 text-center border border-gray-100 shadow-sm animate-fade-up delay-${i+2}`}>
                <div className="relative inline-block mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-2xl mx-auto border border-red-100">
                    {s.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-600 text-white text-xs flex items-center justify-center font-bold shadow-md">
                    {s.num}
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 px-5 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 animate-fade-up">
            <div className="section-tag mx-auto">💬 รีวิวจากลูกค้า</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900">
              กว่า <span className="text-red-600">50,000 คน</span> ไว้วางใจเรา
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className={`testimonial-card animate-fade-up delay-${i+2}`}>
                {/* Quote icon */}
                <div className="text-red-200 text-5xl font-serif leading-none mb-3 font-display">&ldquo;</div>
                <div className="stars text-sm mb-3">{'★'.repeat(t.stars)}</div>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{t.text}</p>
                <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-xl border border-red-100">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs bg-green-50 text-green-600 px-2.5 py-1 rounded-full font-medium border border-green-100">
                      ✓ {t.product}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST & SECURITY ── */}
      <section className="bg-gray-50 py-12 px-5 md:px-10 border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs font-bold tracking-widest text-slate-400 uppercase mb-6">ความปลอดภัยและมาตรฐาน</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: '🔒', label: 'SSL 256-bit Encrypted', color: 'border-green-200 text-green-700 bg-green-50' },
              { icon: '🏛️', label: 'ขึ้นทะเบียน ธปท.', color: 'border-blue-200 text-blue-700 bg-blue-50' },
              { icon: '🛡️', label: 'PDPA Compliant', color: 'border-violet-200 text-violet-700 bg-violet-50' },
              { icon: '✅', label: 'ISO 27001 Certified', color: 'border-amber-200 text-amber-700 bg-amber-50' },
              { icon: '🏆', label: 'Fintech Award 2024', color: 'border-red-200 text-red-700 bg-red-50' },
              { icon: '📱', label: 'ข้อมูลไม่ถูกขายต่อ', color: 'border-teal-200 text-teal-700 bg-teal-50' },
            ].map((b) => (
              <div key={b.label} className={`trust-pill ${b.color} border`}>
                <span>{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-5 md:px-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-up">
          <ManiHappyLogo size={56} className="mx-auto mb-6" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            พร้อมเริ่มต้นแล้วหรือยัง?
          </h2>
          <p className="text-slate-500 mb-8 text-base max-w-lg mx-auto">
            สมัครฟรี ไม่มีค่าธรรมเนียม ไม่มีผลต่อ Credit Score<br />
            รู้ผลเบื้องต้นภายใน <strong className="text-gray-900">15 นาที</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/signup" className="btn-primary px-10 py-4 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2">
              สมัครสมาชิกฟรี — เริ่มเลย!
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="/login" className="btn-outline px-8 py-4 rounded-xl text-sm inline-flex items-center justify-center">
              มีบัญชีแล้ว? เข้าสู่ระบบ
            </a>
          </div>
          <p className="mt-5 text-xs text-slate-300">
            🔒 ปลอดภัย 100% · ไม่มีค่าใช้จ่ายซ่อน · ยกเลิกได้ทุกเมื่อ
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-100 py-10 px-5 md:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ManiHappyLogo size={28} />
            <span className="font-bold text-gray-800">Mani Happy</span>
            <span className="text-xs text-slate-300">by Vionex Corporation</span>
          </div>
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} Mani Happy. สงวนลิขสิทธิ์ทุกประการ</p>
          <div className="flex gap-5 text-xs text-slate-400">
            <a href="#" className="hover:text-red-600 transition-colors">นโยบายความเป็นส่วนตัว</a>
            <a href="#" className="hover:text-red-600 transition-colors">ข้อกำหนด</a>
            <a href="#" className="hover:text-red-600 transition-colors">ติดต่อเรา</a>
          </div>
        </div>
      </footer>

    </div>
  )
}
