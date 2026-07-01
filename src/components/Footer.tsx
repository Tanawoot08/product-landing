const columns = [
  {
    title: 'ร้านค้า',
    links: ['สินค้าทั้งหมด', 'สินค้าขายดี', 'สินค้ามาใหม่', 'โปรโมชัน'],
  },
  {
    title: 'ช่วยเหลือ',
    links: ['วิธีสั่งซื้อ', 'การจัดส่ง', 'การคืนสินค้า', 'คำถามที่พบบ่อย'],
  },
  {
    title: 'เกี่ยวกับเรา',
    links: ['เรื่องราวบ้านสุข', 'ร่วมงานกับเรา', 'นโยบายความเป็นส่วนตัว', 'ติดต่อเรา'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#" className="flex items-center gap-2 font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg">
                🏠
              </span>
              <span className="text-lg">บ้านสุข</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              ร้านของใช้ในบ้านครบวงจร คัดสรรคุณภาพในราคาที่จับต้องได้
              เพื่อทุกบ้านมีความสุข
            </p>
            <div className="mt-5 flex gap-3 text-xl">
              <a href="#" aria-label="Facebook" className="transition-opacity hover:opacity-70">
                📘
              </a>
              <a href="#" aria-label="LINE" className="transition-opacity hover:opacity-70">
                💬
              </a>
              <a href="#" aria-label="Instagram" className="transition-opacity hover:opacity-70">
                📸
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-brand-400">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} บ้านสุข. สงวนลิขสิทธิ์ทุกประการ</p>
          <p>ทำด้วย 💚 ในประเทศไทย</p>
        </div>
      </div>
    </footer>
  )
}
