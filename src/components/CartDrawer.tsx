import { useCart, FREE_SHIPPING_THRESHOLD } from '../context/CartContext'
import { formatBaht } from '../lib/format'

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQty,
    removeItem,
    subtotal,
    shippingFee,
    openCheckout,
  } = useCart()

  const remainingForFree = FREE_SHIPPING_THRESHOLD - subtotal

  return (
    <>
      {/* backdrop */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-[60] bg-slate-900/40 transition-opacity ${
          isCartOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isCartOpen}
      />

      {/* panel */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="ตะกร้าสินค้า"
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">
            🛒 ตะกร้าของคุณ
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="ปิดตะกร้า"
          >
            ✕
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="text-6xl">🛍️</span>
            <p className="text-slate-500">ตะกร้ายังว่างอยู่</p>
            <button
              type="button"
              onClick={closeCart}
              className="mt-2 rounded-full bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
            >
              เลือกซื้อสินค้า
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
                  ซื้อเพิ่มอีก ฿{formatBaht(remainingForFree)} รับส่งฟรีทันที! 🚚
                </p>
              )}

              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div
                    className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${item.accent} text-3xl`}
                  >
                    {item.emoji}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-slate-400 transition-colors hover:text-rose-500"
                        aria-label="ลบสินค้า"
                      >
                        🗑️
                      </button>
                    </div>
                    <p className="text-sm text-slate-500">
                      ฿{formatBaht(item.price)}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
                          aria-label="ลดจำนวน"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-medium">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50"
                          aria-label="เพิ่มจำนวน"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-semibold text-slate-900">
                        ฿{formatBaht(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <footer className="space-y-3 border-t border-slate-100 px-5 py-4">
              <div className="flex justify-between text-sm text-slate-600">
                <span>ยอดรวมสินค้า</span>
                <span>฿{formatBaht(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-600">
                <span>ค่าจัดส่ง</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="font-medium text-brand-600">ฟรี</span>
                  ) : (
                    `฿${formatBaht(shippingFee)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold text-slate-900">
                <span>รวมทั้งหมด</span>
                <span>฿{formatBaht(subtotal + shippingFee)}</span>
              </div>
              <button
                type="button"
                onClick={openCheckout}
                className="w-full rounded-full bg-brand-700 py-3.5 font-semibold text-white transition-colors hover:bg-brand-800"
              >
                ดำเนินการสั่งซื้อ →
              </button>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}
