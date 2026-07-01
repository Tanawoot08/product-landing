const reviews = [
  {
    name: 'คุณแนน',
    location: 'กรุงเทพฯ',
    avatar: '👩',
    text: 'ของดีเกินราค​าจริง ๆ กล่องจัดเก็บแข็งแรงมาก บ้านเป็นระเบียบขึ้นเยอะเลยค่ะ ส่งไวด้วย',
  },
  {
    name: 'คุณต้น',
    location: 'เชียงใหม่',
    avatar: '🧑',
    text: 'สั่งหม้อหุงข้าวมา ใช้ดีมาก แพ็กมาอย่างดีไม่มีบุบเลย จ่ายปลายทางสะดวกสุด ๆ',
  },
  {
    name: 'คุณมิ้น',
    location: 'ขอนแก่น',
    avatar: '👩‍🦰',
    text: 'ประทับใจบริการหลังการขาย สอบถามตอบไวมาก ซื้อซ้ำหลายรอบแล้ว แนะนำเลยค่ะ',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-brand-700">เสียงจากลูกค้า</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            ลูกค้ากว่า 50,000 คนบอกต่อ
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
            >
              <div className="flex gap-0.5 text-amber-500">
                {'★★★★★'.split('').map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-slate-700">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 text-xl">
                  {r.avatar}
                </span>
                <div>
                  <p className="font-semibold text-slate-900">{r.name}</p>
                  <p className="text-sm text-slate-500">{r.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
