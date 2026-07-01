const benefits = [
  { emoji: '🚚', title: 'ส่งฟรีทั่วไทย', desc: 'เมื่อสั่งครบ 499 บาท' },
  { emoji: '💰', title: 'จ่ายปลายทางได้', desc: 'เก็บเงินเมื่อรับสินค้า' },
  { emoji: '🔄', title: 'คืนได้ใน 30 วัน', desc: 'ไม่พอใจยินดีคืนเงิน' },
  { emoji: '✅', title: 'คัดคุณภาพทุกชิ้น', desc: 'ตรวจสอบก่อนจัดส่ง' },
]

export default function Benefits() {
  return (
    <section className="border-y border-slate-100 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
        {benefits.map((b) => (
          <div key={b.title} className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-2xl">
              {b.emoji}
            </span>
            <div>
              <p className="font-semibold text-slate-900">{b.title}</p>
              <p className="text-sm text-slate-500">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
