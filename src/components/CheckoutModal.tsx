import { useState } from 'react'
import { useCart, COD_FEE } from '../context/CartContext'
import { formatBaht } from '../lib/format'
import type { CartItem } from '../context/CartContext'

type PaymentMethod = 'transfer' | 'cod'

type FormState = {
  fullName: string
  phone: string
  address: string
  province: string
  postalCode: string
  note: string
}

type PlacedOrder = {
  orderNo: string
  items: CartItem[]
  form: FormState
  payment: PaymentMethod
  total: number
}

const BANK = {
  name: 'ธนาคารกสิกรไทย',
  account: '123-4-56789-0',
  holder: 'บริษัท บ้านสุข จำกัด',
}

const emptyForm: FormState = {
  fullName: '',
  phone: '',
  address: '',
  province: '',
  postalCode: '',
  note: '',
}

export default function CheckoutModal() {
  const {
    items,
    subtotal,
    shippingFee,
    isCheckoutOpen,
    closeCheckout,
    clear,
  } = useCart()

  const [form, setForm] = useState<FormState>(emptyForm)
  const [payment, setPayment] = useState<PaymentMethod>('transfer')
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null)

  if (!isCheckoutOpen) return null

  const codFee = payment === 'cod' ? COD_FEE : 0
  const total = subtotal + shippingFee + codFee

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.fullName.trim()) next.fullName = 'กรุณากรอกชื่อ-นามสกุล'
    if (!/^0\d{8,9}$/.test(form.phone.trim()))
      next.phone = 'กรุณากรอกเบอร์โทรให้ถูกต้อง (เช่น 0812345678)'
    if (!form.address.trim()) next.address = 'กรุณากรอกที่อยู่จัดส่ง'
    if (!form.province.trim()) next.province = 'กรุณากรอกจังหวัด'
    if (!/^\d{5}$/.test(form.postalCode.trim()))
      next.postalCode = 'รหัสไปรษณีย์ต้องเป็นตัวเลข 5 หลัก'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    const orderNo = 'BS' + Date.now().toString().slice(-8)
    setPlacedOrder({ orderNo, items: [...items], form, payment, total })
    clear()
  }

  function handleClose() {
    closeCheckout()
    // reset for the next order after the closing animation
    setTimeout(() => {
      setPlacedOrder(null)
      setForm(emptyForm)
      setPayment('transfer')
      setErrors({})
    }, 200)
  }

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-900/50 p-4 sm:p-6">
      <div className="mx-auto my-4 w-full max-w-2xl rounded-3xl bg-white shadow-2xl">
        {placedOrder ? (
          <OrderSuccess order={placedOrder} onClose={handleClose} />
        ) : (
          <form onSubmit={handleSubmit}>
            <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">ยืนยันการสั่งซื้อ</h2>
              <button
                type="button"
                onClick={closeCheckout}
                className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="ปิด"
              >
                ✕
              </button>
            </header>

            <div className="space-y-6 px-6 py-5">
              {/* Delivery details */}
              <section>
                <h3 className="mb-3 font-semibold text-slate-900">
                  📍 ที่อยู่จัดส่ง
                </h3>
                <div className="grid gap-4">
                  <Field
                    label="ชื่อ-นามสกุลผู้รับ"
                    value={form.fullName}
                    onChange={(v) => update('fullName', v)}
                    error={errors.fullName}
                    placeholder="เช่น สมชาย ใจดี"
                  />
                  <Field
                    label="เบอร์โทรศัพท์"
                    type="tel"
                    value={form.phone}
                    onChange={(v) => update('phone', v)}
                    error={errors.phone}
                    placeholder="0812345678"
                  />
                  <Field
                    label="ที่อยู่ (บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต)"
                    as="textarea"
                    value={form.address}
                    onChange={(v) => update('address', v)}
                    error={errors.address}
                    placeholder="123/45 ถนนสุขใจ ตำบลบางรัก อำเภอเมือง"
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="จังหวัด"
                      value={form.province}
                      onChange={(v) => update('province', v)}
                      error={errors.province}
                      placeholder="กรุงเทพมหานคร"
                    />
                    <Field
                      label="รหัสไปรษณีย์"
                      value={form.postalCode}
                      onChange={(v) => update('postalCode', v)}
                      error={errors.postalCode}
                      placeholder="10500"
                    />
                  </div>
                  <Field
                    label="หมายเหตุถึงผู้จัดส่ง (ไม่บังคับ)"
                    as="textarea"
                    value={form.note}
                    onChange={(v) => update('note', v)}
                    placeholder="เช่น ฝากไว้ที่ป้อมยาม โทรก่อนส่ง"
                  />
                </div>
              </section>

              {/* Payment method */}
              <section>
                <h3 className="mb-3 font-semibold text-slate-900">
                  💳 วิธีการชำระเงิน
                </h3>
                <div className="grid gap-3">
                  <PaymentOption
                    active={payment === 'transfer'}
                    onSelect={() => setPayment('transfer')}
                    emoji="🏦"
                    title="โอนเงินผ่านธนาคาร"
                    desc="โอนแล้วแจ้งสลิป จัดส่งทันทีหลังตรวจสอบยอด"
                  />
                  {payment === 'transfer' && (
                    <div className="rounded-2xl bg-brand-50 px-4 py-3 text-sm text-slate-700">
                      <p className="font-medium text-brand-800">
                        โอนเข้าบัญชีด้านล่างหลังยืนยันคำสั่งซื้อ
                      </p>
                      <p className="mt-1">
                        {BANK.name} · เลขที่บัญชี{' '}
                        <span className="font-semibold">{BANK.account}</span>
                      </p>
                      <p>ชื่อบัญชี {BANK.holder}</p>
                    </div>
                  )}
                  <PaymentOption
                    active={payment === 'cod'}
                    onSelect={() => setPayment('cod')}
                    emoji="💵"
                    title="เก็บเงินปลายทาง (COD)"
                    desc={`ชำระเงินสดกับพนักงานเมื่อรับสินค้า (+฿${COD_FEE} ค่าบริการ)`}
                  />
                </div>
              </section>

              {/* Order summary */}
              <section className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                <h3 className="mb-3 font-semibold text-slate-900">สรุปคำสั่งซื้อ</h3>
                <ul className="space-y-2 text-sm">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between gap-3 text-slate-600"
                    >
                      <span className="min-w-0">
                        {item.emoji} {item.name} × {item.qty}
                      </span>
                      <span className="shrink-0 whitespace-nowrap">
                        ฿{formatBaht(item.price * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-3 text-sm">
                  <Row label="ยอดรวมสินค้า" value={`฿${formatBaht(subtotal)}`} />
                  <Row
                    label="ค่าจัดส่ง"
                    value={shippingFee === 0 ? 'ฟรี' : `฿${formatBaht(shippingFee)}`}
                  />
                  {codFee > 0 && (
                    <Row label="ค่าบริการเก็บเงินปลายทาง" value={`฿${formatBaht(codFee)}`} />
                  )}
                </div>
                <div className="mt-3 flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                  <span>ยอดชำระทั้งหมด</span>
                  <span>฿{formatBaht(total)}</span>
                </div>
              </section>
            </div>

            <footer className="border-t border-slate-100 px-6 py-4">
              <button
                type="submit"
                className="w-full rounded-full bg-brand-700 py-3.5 font-semibold text-white transition-colors hover:bg-brand-800"
              >
                ยืนยันสั่งซื้อ · ฿{formatBaht(total)}
              </button>
            </footer>
          </form>
        )}
      </div>
    </div>
  )
}

function OrderSuccess({
  order,
  onClose,
}: {
  order: PlacedOrder
  onClose: () => void
}) {
  return (
    <div className="px-6 py-10 text-center">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-100 text-5xl">
        ✅
      </div>
      <h2 className="mt-5 text-2xl font-bold text-slate-900">สั่งซื้อสำเร็จ!</h2>
      <p className="mt-2 text-slate-600">
        ขอบคุณคุณ {order.form.fullName} เลขที่คำสั่งซื้อของคุณคือ
      </p>
      <p className="mt-1 text-lg font-bold text-brand-700">#{order.orderNo}</p>

      <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-slate-100 bg-slate-50 p-5 text-left text-sm">
        {order.payment === 'transfer' ? (
          <>
            <p className="font-semibold text-slate-900">
              🏦 กรุณาโอนเงิน ฿{formatBaht(order.total)}
            </p>
            <p className="mt-2 text-slate-600">
              {BANK.name}
              <br />
              เลขที่บัญชี <span className="font-semibold">{BANK.account}</span>
              <br />
              ชื่อบัญชี {BANK.holder}
            </p>
            <p className="mt-3 text-slate-500">
              โอนแล้วแจ้งสลิปทาง LINE: @baansuk เพื่อยืนยันการจัดส่ง
            </p>
          </>
        ) : (
          <>
            <p className="font-semibold text-slate-900">
              💵 เก็บเงินปลายทาง ฿{formatBaht(order.total)}
            </p>
            <p className="mt-2 text-slate-600">
              เตรียมเงินสดให้พนักงานจัดส่งเมื่อรับสินค้าได้เลย
            </p>
          </>
        )}
        <p className="mt-4 border-t border-slate-200 pt-3 text-slate-600">
          📦 จัดส่งไปที่: {order.form.address} {order.form.province}{' '}
          {order.form.postalCode}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-8 rounded-full bg-brand-700 px-8 py-3 font-semibold text-white hover:bg-brand-800"
      >
        เลือกซื้อสินค้าต่อ
      </button>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-slate-600">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

function PaymentOption({
  active,
  onSelect,
  emoji,
  title,
  desc,
}: {
  active: boolean
  onSelect: () => void
  emoji: string
  title: string
  desc: string
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left transition-colors ${
        active
          ? 'border-brand-600 bg-brand-50'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <span className="text-2xl">{emoji}</span>
      <span className="flex-1">
        <span className="block font-semibold text-slate-900">{title}</span>
        <span className="block text-sm text-slate-500">{desc}</span>
      </span>
      <span
        className={`grid h-5 w-5 place-items-center rounded-full border-2 ${
          active ? 'border-brand-600' : 'border-slate-300'
        }`}
      >
        {active && <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />}
      </span>
    </button>
  )
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
  as = 'input',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  type?: string
  as?: 'input' | 'textarea'
}) {
  const base =
    'w-full rounded-xl border px-4 py-2.5 text-slate-900 outline-none transition-colors focus:ring-2'
  const state = error
    ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100'
    : 'border-slate-200 focus:border-brand-500 focus:ring-brand-100'

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </span>
      {as === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={2}
          className={`${base} ${state} resize-none`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${base} ${state}`}
        />
      )}
      {error && <span className="mt-1 block text-sm text-rose-500">{error}</span>}
    </label>
  )
}
