# บ้านสุข · Product Landing Page

Landing / sell page ร้านของใช้ในบ้าน สร้างด้วย **React + TypeScript + Vite + Tailwind CSS v4**
รองรับการสั่งซื้อจริง (ฝั่งหน้าเว็บ): เลือกสินค้า → ตะกร้า → กรอกที่อยู่ → เลือกชำระเงิน → ยืนยันคำสั่งซื้อ

## ✨ ฟีเจอร์

- **Responsive** ครบทุก breakpoint (มือถือ / แท็บเล็ต / เดสก์ท็อป)
- **ตะกร้าสินค้า** เพิ่ม/ลด/ลบ พร้อมบันทึกลง `localStorage`
- **คิดค่าส่งอัตโนมัติ** — ฟรีเมื่อสั่งครบตามยอดที่กำหนด
- **เช็คเอาต์** กรอกชื่อ–ที่อยู่ พร้อม validation
- **ชำระเงิน 2 ช่องทาง** — โอนผ่านธนาคาร (แสดงเลขบัญชี) หรือเก็บเงินปลายทาง (COD)
- หน้า**ยืนยันคำสั่งซื้อ**พร้อมเลขที่ออเดอร์

## 🛠 เทคโนโลยี

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)

## 🚀 เริ่มต้นใช้งาน

```bash
npm install      # ติดตั้ง dependencies
npm run dev      # รัน dev server (http://localhost:5173)
npm run build    # type-check + build สำหรับ production -> dist/
npm run preview  # พรีวิว production build
```

## 📁 โครงสร้างหลัก

```
src/
├── App.tsx                 # ประกอบทุก section + overlays
├── components/             # Navbar, Hero, Products, Cart, Checkout ฯลฯ
├── context/CartContext.tsx # state ตะกร้า + ค่าส่ง/COD + localStorage
├── data/products.ts        # ข้อมูลสินค้า (แก้ที่เดียว)
└── lib/format.ts           # helper แสดงราคาเงินบาท
```

## 📝 หมายเหตุ

ตอนนี้คำสั่งซื้อเป็น flow ฝั่งหน้าเว็บล้วน ๆ ยังไม่ได้เชื่อม backend
เลขบัญชีธนาคารใน `src/components/CheckoutModal.tsx` เป็นตัวอย่าง แก้เป็นบัญชีจริงได้เลย
