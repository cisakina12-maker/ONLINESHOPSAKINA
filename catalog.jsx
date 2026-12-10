import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { ProductCard } from "./ProductCard";

const Chip = ({ active, label, n, onClick }) => (
  <button
    onClick={onClick}
    data-testid={`category-chip-${label.toLowerCase().replace(/\s+/g, "-")}`}
    className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium capitalize transition-colors ${active ? "text-white" : "text-plum-soft hover:text-plum bg-white/70 border border-[#F3D5DC]"}`}
  >
    {active && <motion.span layoutId="chip-bg" className="absolute inset-0 rounded-full bg-[#D35D77]" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
    <span className="relative">{label} <span className="opacity-70 text-xs">{n}</span></span>
  </button>
);

export const Catalog = ({ products, loading, error, onAdd }) => {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Semua");
  const cats = useMemo(() => {
    const m = {};
    products.forEach((p) => { const k = p.kategori || "Umum"; m[k] = (m[k] || 0) + 1; });
    return m;
  }, [products]);
  const list = products.filter((p) =>
    (cat === "Semua" || (p.kategori || "Umum") === cat) &&
    `${p.nama} ${p.deskripsi || ""}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <section id="katalog" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div>
          <p className="overline mb-4">Katalog</p>
          <h2 className="font-display text-4xl md:text-6xl text-plum leading-none">Pilihan <span className="italic text-rosegold-grad">hari ini</span></h2>
        </div>
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B06A78]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari produk..."
            data-testid="search-input"
            className="w-full rounded-full bg-white border border-[#F3D5DC] pl-12 pr-11 py-3.5 text-sm text-plum placeholder:text-[#8A6973] outline-none focus:ring-2 focus:ring-[#E87A90]/50"
          />
          {q && <button onClick={() => setQ("")} data-testid="search-clear" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A6973] hover:text-plum"><X className="w-4 h-4" /></button>}
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 mb-12 no-scrollbar" data-testid="category-filter">
        <Chip label="Semua" n={products.length} active={cat === "Semua"} onClick={() => setCat("Semua")} />
        {Object.entries(cats).map(([k, n]) => <Chip key={k} label={k} n={n} active={cat === k} onClick={() => setCat(k)} />)}
      </div>

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14" data-testid="product-loading">
          {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/5] rounded-t-[999px] rounded-b-[1.75rem] shimmer" />)}
        </div>
      )}
      {error && <p className="text-center py-16 text-[#B33951] font-medium" data-testid="product-error">Gagal memuat produk dari database.</p>}
      {!loading && !error && list.length === 0 && (
        <p className="text-center py-16 text-plum-soft" data-testid="product-empty">Produk tidak ditemukan. Coba kata kunci lain.</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14" data-testid="product-grid">
        {list.map((p, i) => <ProductCard key={p.id} p={p} index={i} onAdd={onAdd} />)}
      </div>
    </section>
  );
};
