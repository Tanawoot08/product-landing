import { useState } from 'react'

export default function CTA() {
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!phone.trim()) return
    setSent(true)
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-700 px-6 py-14 text-center shadow-xl sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-600/60" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-800/60" />

          <div className="relative">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              รับส่วนลด 10% สำหรับออเดอร์แรก
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-brand-50">
              ทิ้งเบอร์ไว้ให้เราติดต่อกลับ พร้อมรับโค้ดส่วนลดและโปรโมชันดี ๆ ก่อนใคร
            </p>

            {sent ? (
              <div className="mx-auto mt-8 max-w-md rounded-2xl bg-white/15 px-6 py-5 text-white">
                🎉 ขอบคุณค่ะ! ทีมงานจะติดต่อกลับที่เบอร์{' '}
                <span className="font-semibold">{phone}</span> โดยเร็วที่สุด
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="กรอกเบอร์โทรศัพท์ของคุณ"
                  className="flex-1 rounded-full border-0 px-6 py-3.5 text-slate-900 outline-none ring-2 ring-transparent focus:ring-brand-300"
                />
                <button
                  type="submit"
                  className="rounded-full bg-white px-8 py-3.5 font-semibold text-brand-700 transition-colors hover:bg-brand-50"
                >
                  รับส่วนลด
                </button>
              </form>
            )}

            <p className="relative mt-4 text-sm text-brand-100">
              🔒 เราเก็บข้อมูลของคุณเป็นความลับ ไม่ส่งต่อให้บุคคลที่สาม
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
