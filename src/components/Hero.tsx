const stats = [
  { value: "50,000+", label: "ลูกค้าไว้วางใจ" },
  { value: "4.9★", label: "คะแนนรีวิวเฉลี่ย" },
  { value: "1–2 วัน", label: "จัดส่งทั่วไทย" },
]

const floatingCards = [
  { emoji: "🧺", title: "จัดเก็บของ", top: "top-6 left-0" },
  { emoji: "🍚", title: "เครื่องครัว", top: "top-24 right-2" },
  { emoji: "🧴", title: "ห้องน้ำ", top: "bottom-6 left-6" },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-800">
            🎉 ส่งฟรีเมื่อสั่งครบ 699 บาท
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            ของใช้ในบ้าน
            <br />
            <span className="text-brand-700">คุณภาพดี</span> ในราคาที่คุณรัก
          </h1>

          <p className="mt-6 max-w-lg text-lg text-slate-600">
            คัดสรรของใช้จำเป็นทุกมุมบ้าน ตั้งแต่ครัวถึงห้องน้ำ คุณภาพคัดพิเศษ
            ส่งไว จ่ายปลายทางได้ รับประกันความพอใจ 30 วัน
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#products"
              className="rounded-full bg-brand-700 px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-brand-700/20 transition-all hover:-translate-y-0.5 hover:bg-brand-800"
            >
              🛍️ เลือกซื้อสินค้า
            </a>
            <a
              href="#features"
              className="rounded-full border border-slate-300 bg-white px-8 py-3.5 text-center text-base font-semibold text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700"
            >
              ทำไมต้องบ้านสุข
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-slate-200 pt-8 sm:mt-12 sm:gap-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-slate-500 sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-xs sm:max-w-md">
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand-200 via-brand-100 to-amber-100" />
          <div className="absolute inset-0 grid place-items-center text-[7rem] drop-shadow-sm sm:text-[10rem]">
            🏡
          </div>
          {floatingCards.map((c) => (
            <div
              key={c.title}
              className={`absolute ${c.top} flex items-center gap-2 rounded-2xl bg-white/90 px-3 py-2 shadow-xl ring-1 ring-slate-100 backdrop-blur sm:gap-3 sm:px-4 sm:py-3`}
            >
              <span className="text-xl sm:text-2xl">{c.emoji}</span>
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                {c.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
