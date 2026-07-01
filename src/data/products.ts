export type Product = {
  id: number
  name: string
  category: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  emoji: string
  accent: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'ชุดกล่องจัดเก็บอเนกประสงค์',
    category: 'จัดระเบียบบ้าน',
    price: 349,
    oldPrice: 499,
    rating: 4.8,
    reviews: 1243,
    emoji: '🧺',
    accent: 'from-amber-100 to-amber-200',
    badge: 'ขายดี',
  },
  {
    id: 2,
    name: 'ชุดผ้าขนหนูฝ้ายแท้ 100%',
    category: 'ห้องน้ำ',
    price: 259,
    oldPrice: 320,
    rating: 4.9,
    reviews: 892,
    emoji: '🧴',
    accent: 'from-sky-100 to-sky-200',
  },
  {
    id: 3,
    name: 'หม้อหุงข้าวดิจิทัล 1.8 ลิตร',
    category: 'เครื่องครัว',
    price: 1290,
    oldPrice: 1690,
    rating: 4.7,
    reviews: 2051,
    emoji: '🍚',
    accent: 'from-rose-100 to-rose-200',
    badge: 'ลดพิเศษ',
  },
  {
    id: 4,
    name: 'ชุดภาชนะเก็บอาหารฝาล็อก 8 ชิ้น',
    category: 'เครื่องครัว',
    price: 429,
    rating: 4.8,
    reviews: 674,
    emoji: '🥡',
    accent: 'from-emerald-100 to-emerald-200',
  },
  {
    id: 5,
    name: 'โคมไฟตั้งโต๊ะปรับแสงได้',
    category: 'ของแต่งบ้าน',
    price: 590,
    oldPrice: 790,
    rating: 4.9,
    reviews: 431,
    emoji: '💡',
    accent: 'from-violet-100 to-violet-200',
    badge: 'มาใหม่',
  },
  {
    id: 6,
    name: 'ชุดแปรงทำความสะอาดครบเซ็ต',
    category: 'อุปกรณ์ทำความสะอาด',
    price: 199,
    oldPrice: 289,
    rating: 4.6,
    reviews: 1580,
    emoji: '🧽',
    accent: 'from-teal-100 to-teal-200',
  },
]
