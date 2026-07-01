import { products, type Product } from '../data/products'
import { formatBaht } from '../lib/format'
import { useCart } from '../context/CartContext'

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <div
        className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${product.accent}`}
      >
        <span className="text-7xl transition-transform group-hover:scale-110">
          {product.emoji}
        </span>
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold text-white">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-rose-500 px-3 py-1 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
          {product.category}
        </p>
        <h3 className="mt-1 font-semibold text-slate-900">{product.name}</h3>

        <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <span className="text-amber-500">★</span>
          <span className="font-medium text-slate-700">{product.rating}</span>
          <span>({formatBaht(product.reviews)} รีวิว)</span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <p className="text-xl font-bold text-slate-900">
              ฿{formatBaht(product.price)}
            </p>
            {product.oldPrice && (
              <p className="text-sm text-slate-400 line-through">
                ฿{formatBaht(product.oldPrice)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="mt-3 w-full rounded-full bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800 active:scale-95"
          >
            🛒 หยิบใส่ตะกร้า
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-brand-700">สินค้าแนะนำ</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            ของใช้ยอดนิยมประจำบ้าน
          </h2>
          <p className="mt-4 text-slate-600">
            คัดมาให้แล้วทุกชิ้นที่ลูกค้าซื้อซ้ำมากที่สุด พร้อมส่งถึงหน้าบ้านคุณ
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-block rounded-full border border-brand-600 px-8 py-3 font-semibold text-brand-700 transition-colors hover:bg-brand-50"
          >
            ดูสินค้าทั้งหมด →
          </a>
        </div>
      </div>
    </section>
  )
}
