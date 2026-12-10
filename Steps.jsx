import { motion } from "framer-motion";

const steps = [
  ["01", "Pilih produk", "Jelajahi katalog dan tambahkan produk favoritmu ke keranjang."],
  ["02", "Isi data", "Tulis nama, nomor WhatsApp, dan alamat pengiriman."],
  ["03", "Konfirmasi", "Pesanan terkirim ke WhatsApp admin, tinggal tunggu info ongkir."],
];

export const Steps = () => (
  <section id="cara-pesan" className="bg-[#FDE8ED] py-20 md:py-28">
    <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4">
        <p className="overline mb-4">Cara Pesan</p>
        <h2 className="font-display text-4xl md:text-5xl text-plum leading-tight">Tiga langkah, <span className="italic text-rosegold-grad">tanpa ribet.</span></h2>
      </div>
      <div className="lg:col-span-8 grid sm:grid-cols-3 gap-6">
        {steps.map(([n, t, d], i) => (
          <motion.div key={n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: i * 0.1 }} className="rounded-[2rem] bg-[#FFF5F7] p-7 border border-[#F3D5DC]" data-testid={`step-${n}`}>
            <span className="font-display italic text-5xl text-rosegold-grad">{n}</span>
            <h3 className="mt-6 font-display text-2xl text-plum">{t}</h3>
            <p className="mt-2 text-sm text-plum-soft leading-relaxed">{d}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="bg-plum text-[#F7D9E0] py-12">
    <div className="max-w-7xl mx-auto px-5 md:px-10 flex flex-col md:flex-row justify-between gap-4 text-sm">
      <p data-testid="footer-copyright">© 2026 Toko Kreatif Mahasiswa. All rights reserved.</p>
      <p className="font-display italic text-lg text-[#F7C6D2]" data-testid="footer-powered">Powered by sakina rahma dania.com</p>
    </div>
  </footer>
);
