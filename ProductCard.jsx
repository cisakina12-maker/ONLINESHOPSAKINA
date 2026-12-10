import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { FALLBACK_IMG, rupiah } from "@/lib/shop";

export const ProductCard = ({ p, index, onAdd }) => {
  const [added, setAdded] = useState(false);
  const stok = Number(p.stok || 0);
  const handle = () => {
    onAdd(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
      data-testid={`product-card-${p.id}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] bg-[#FDE8ED] spotlight">
        <img
          src={p.foto || FALLBACK_IMG}
          onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
          alt={p.nama}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <span className="absolute top-[18%] left-4 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-xs font-semibold text-[#B33951] capitalize">
          {p.kategori || "Umum"}
        </span>
        <span className={`absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-semibold ${stok > 0 ? "bg-plum/80 text-white" : "bg-white text-[#B33951]"}`} data-testid={`product-stock-${p.id}`}>
          {stok > 0 ? `Sisa stok ${stok}` : "Habis"}
        </span>
      </div>
      <div className="pt-5 px-1 flex-1 flex flex-col">
        <h3 className="font-display text-2xl text-plum capitalize leading-tight" data-testid={`product-name-${p.id}`}>{p.nama}</h3>
        <p className="mt-2 text-sm text-plum-soft leading-relaxed line-clamp-2">{p.deskripsi}</p>
        <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#F3D5DC] mt-5">
          <span className="font-semibold text-lg text-[#B33951]" data-testid={`product-price-${p.id}`}>{rupiah(p.harga)}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handle}
            disabled={stok <= 0}
            data-testid={`add-to-cart-${p.id}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D35D77] px-4 py-2 text-xs font-semibold text-[#D35D77] hover:bg-[#D35D77] hover:text-white transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            {added ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {added ? "Ditambahkan" : "Keranjang"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
};
