import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Logo } from "./Logo";

export const Navbar = ({ count, onCart }) => (
  <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-xl bg-[#FFF5F7]/75 border-b border-[#F3D5DC]/70">
    <div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
      <Logo />
      <nav className="hidden md:flex items-center gap-10 text-sm text-plum-soft">
        <a href="#katalog" className="nav-link" data-testid="nav-katalog">Katalog</a>
        <a href="#cara-pesan" className="nav-link" data-testid="nav-cara-pesan">Cara Pesan</a>
      </nav>
      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={onCart}
        data-testid="cart-open-button"
        className="relative flex items-center gap-2 rounded-full bg-plum text-[#FFF5F7] pl-4 pr-5 py-2.5 text-sm font-semibold hover:bg-[#6a2c40] transition-colors"
      >
        <ShoppingBag className="w-4 h-4" />
        <span className="hidden sm:inline">Keranjang</span>
        <AnimatePresence>
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            data-testid="cart-count"
            className="absolute -top-1.5 -right-1.5 min-w-[22px] h-[22px] px-1 rounded-full bg-[#E87A90] text-white text-xs font-bold flex items-center justify-center ring-2 ring-[#FFF5F7]"
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  </header>
);
