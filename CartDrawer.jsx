import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { API_URL, WA_ADMIN, FALLBACK_IMG, rupiah, buildWaText } from "@/lib/shop";

const inputCls = "w-full rounded-2xl bg-white border border-[#F3D5DC] px-4 py-3 text-sm text-plum placeholder:text-[#8A6973] outline-none focus:ring-2 focus:ring-[#E87A90]/50";

const Item = ({ item, setQty }) => (
  <motion.div layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}
    className="flex gap-4 items-center bg-white rounded-3xl p-3 border border-[#F3D5DC]" data-testid={`cart-item-${item.id}`}>
    <img src={item.foto || FALLBACK_IMG} onError={(e) => (e.currentTarget.src = FALLBACK_IMG)} alt={item.nama} className="w-16 h-16 rounded-2xl object-cover" />
    <div className="flex-1 min-w-0">
      <p className="font-display text-lg text-plum capitalize truncate">{item.nama}</p>
      <p className="text-xs text-[#B33951] font-semibold">{rupiah(item.harga)}</p>
      <div className="mt-2 flex items-center gap-2">
        <button onClick={() => setQty(item.id, item.qty - 1)} data-testid={`cart-dec-${item.id}`} className="w-7 h-7 rounded-full bg-[#FDE8ED] text-plum flex items-center justify-center hover:bg-[#F7C6D2]"><Minus className="w-3 h-3" /></button>
        <span className="w-6 text-center text-sm font-semibold text-plum" data-testid={`cart-qty-${item.id}`}>{item.qty}</span>
        <button onClick={() => setQty(item.id, item.qty + 1)} data-testid={`cart-inc-${item.id}`} className="w-7 h-7 rounded-full bg-[#FDE8ED] text-plum flex items-center justify-center hover:bg-[#F7C6D2]"><Plus className="w-3 h-3" /></button>
      </div>
    </div>
    <button onClick={() => setQty(item.id, 0)} data-testid={`cart-remove-${item.id}`} className="p-2 text-[#B06A78] hover:text-[#B33951]" aria-label="Hapus"><Trash2 className="w-4 h-4" /></button>
  </motion.div>
);

export const CartDrawer = ({ open, onClose, shop }) => {
  const [busy, setBusy] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!shop.cart.length) return toast.error("Keranjang belanja Anda masih kosong!");
    setBusy(true);
    const f = new FormData(e.target);
    const payload = { nama: f.get("nama"), whatsapp: f.get("whatsapp"), alamat: f.get("alamat"), items: shop.cart, total: shop.total };
    const invoice = "INV-" + Date.now().toString().slice(-6);
    fetch(API_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload) }).catch(() => {});
    window.open(`https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(buildWaText(invoice, payload))}`, "_blank");
    shop.clear();
    e.target.reset();
    setBusy(false);
    onClose();
    toast.success(`Pesanan ${invoice} dikirim ke WhatsApp`);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" data-testid="cart-drawer">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-plum/40 backdrop-blur-sm" data-testid="cart-overlay" />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-[#FFF5F7] flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-6 border-b border-[#F3D5DC]">
              <h4 className="font-display text-3xl text-plum">Keranjang <span className="italic text-rosegold-grad">belanja</span></h4>
              <button onClick={onClose} data-testid="cart-close-button" className="w-10 h-10 rounded-full border border-[#F3D5DC] flex items-center justify-center text-plum hover:bg-[#FDE8ED]"><X className="w-4 h-4" /></button>
            </div>
            <div className="flex-1 px-6 py-5 space-y-3">
              {!shop.cart.length && (
                <div className="text-center py-12 text-plum-soft" data-testid="cart-empty">
                  <ShoppingBag className="w-10 h-10 mx-auto mb-3 text-[#E0A9B0]" />Keranjang masih kosong.
                </div>
              )}
              <AnimatePresence>{shop.cart.map((it) => <Item key={it.id} item={it} setQty={shop.setQty} />)}</AnimatePresence>
            </div>
            <div className="px-6 pb-8 pt-5 border-t border-[#F3D5DC] space-y-4 bg-[#FDE8ED]/60">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-plum-soft">Total Pembayaran</span>
                <span className="font-display text-3xl text-plum" data-testid="cart-total">{rupiah(shop.total)}</span>
              </div>
              <form onSubmit={submit} className="space-y-3" data-testid="checkout-form">
                <input name="nama" required placeholder="Nama lengkap — contoh: Budi Santoso" className={inputCls} data-testid="checkout-name-input" />
                <input name="whatsapp" type="tel" required placeholder="Nomor WhatsApp — contoh: 081234567890" className={inputCls} data-testid="checkout-phone-input" />
                <textarea name="alamat" required rows={2} placeholder="Jalan, Nomor Rumah, Kelurahan, Kecamatan, Kota" className={inputCls} data-testid="checkout-address-input" />
                <motion.button whileTap={{ scale: 0.97 }} type="submit" disabled={busy} data-testid="checkout-submit-button"
                  className="w-full rounded-full bg-[#D35D77] text-white font-semibold py-4 hover:bg-[#bf4d67] transition-colors shadow-[0_14px_30px_-10px_rgba(211,93,119,0.7)]">
                  {busy ? "Mencatat Pesanan..." : "Beli Sekarang via WhatsApp"}
                </motion.button>
              </form>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
