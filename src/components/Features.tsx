const features = [
  {
    emoji: '🌿',
    title: 'วัสดุปลอดภัย เป็นมิตรกับบ้าน',
    desc: 'คัดเลือกวัสดุที่ปลอดภัยต่อทุกคนในครอบครัว ผ่านมาตรฐานการตรวจสอบ',
  },
  {
    emoji: '💸',
    title: 'ราคาตรงจากโรงงาน',
    desc: 'ตัดพ่อค้าคนกลาง คุณจึงได้ของดีในราคาที่คุ้มค่ากว่าใคร',
  },
  {
    emoji: '📦',
    title: 'แพ็กอย่างดี ส่งไวถึงมือ',
    desc: 'ห่อกันกระแทกทุกชิ้น จัดส่งภายใน 24 ชั่วโมงหลังยืนยันคำสั่งซื้อ',
  },
  {
    emoji: '💬',
    title: 'ทีมงานพร้อมดูแล',
    desc: 'แชทสอบถามได้ทุกวัน 8:00–22:00 น. ตอบไว ใส่ใจทุกคำถาม',
  },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-brand-700">ทำไมต้องบ้านสุข</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            มากกว่าร้านของใช้ คือคนที่เข้าใจบ้านคุณ
          </h2>
          <p className="mt-4 text-slate-600">
            เราเริ่มจากความตั้งใจอยากให้ทุกบ้านเข้าถึงของใช้ดี ๆ ได้ง่าย
            ในราคาที่จับต้องได้ ทุกสิ่งที่เราเลือกจึงต้องผ่านใจเราก่อนถึงมือคุณ
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
              ✓ รับประกันความพอใจ
            </span>
            <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
              ✓ ของแท้ 100%
            </span>
            <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
              ✓ รีวิวจริงทุกชิ้น
            </span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-3xl border border-slate-100 bg-slate-50/60 p-6 transition-colors hover:border-brand-200 hover:bg-brand-50/40"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl shadow-sm">
                {f.emoji}
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
