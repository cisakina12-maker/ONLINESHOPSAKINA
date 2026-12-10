const items = ["Karya Mahasiswa", "Belanja Mudah", "Checkout via WhatsApp", "Dukung Wirausaha Muda", "Dibuat dengan Cinta"];

const Row = () => (
  <div className="flex shrink-0 items-center gap-10 pr-10">
    {items.map((t) => (
      <span key={t} className="flex items-center gap-10 font-display italic text-3xl md:text-5xl text-[#FFF5F7] whitespace-nowrap">
        {t}
        <svg viewBox="0 0 20 20" className="w-5 h-5 text-[#E0A9B0]"><path d="M10 0l2.5 7.5L20 10l-7.5 2.5L10 20l-2.5-7.5L0 10l7.5-2.5z" fill="currentColor" /></svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <div className="bg-plum py-6 md:py-8 overflow-hidden" data-testid="marquee">
    <div className="flex w-max marquee-track">
      <Row /><Row />
    </div>
  </div>
);
