import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Products from './components/Products'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import CheckoutModal from './components/CheckoutModal'

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen overflow-x-hidden bg-white">
        <Navbar />
        <main>
          <Hero />
          <Benefits />
          <Products />
          <Features />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>

      <CartDrawer />
      <CheckoutModal />
    </CartProvider>
  )
}
