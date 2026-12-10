import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { FALLBACK_IMG } from "@/lib/shop";

const ease = [0.22, 1, 0.36, 1];
const lines = [
  ["Produk", "Kreatif"],
  ["&", "Inovatif"],
  ["Mahasiswa"],
];

const Line = ({ words, i }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span
      className="block"
      initial={{ y: "110%" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
    >
      {words.map((w, k) => (
        <span key={k} className={w === "Inovatif" || w === "&" ? "italic text-rosegold-grad" : ""}>
          {w}{k < words.length - 1 ? " " : ""}
        </span>
      ))}
    </motion.span>
  </span>
);

const Frame = ({ src, className, style, testid }) => (
  <motion.div style={style} className={`absolute overflow-hidden shadow-[0_30px_60px_-20px_rgba(74,32,46,0.35)] ${className}`} data-testid={testid}>
    <img src={src || FALLBACK_IMG} onError={(e) => (e.currentTarget.src = FALLBACK_IMG)} alt="" className="w-full h-full object-cover" />
  </motion.div>
);

export const Hero = ({ photos = [] }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 15 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="top" ref={ref} className="relative pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden grain">
      <div className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full bg-[#F7C6D2]/50 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 relative z-10">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="overline mb-6 flex items-center gap-2" data-testid="hero-badge">
            <Sparkles className="w-3.5 h-3.5" /> Toko Kreatif Mahasiswa · 2026
          </motion.p>
          <h1 className="font-display text-plum text-[13vw] sm:text-7xl lg:text-[6.6rem] leading-[0.92] tracking-tight" data-testid="hero-title">
            {lines.map((w, i) => <Line key={i} words={w} i={i} />)}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease }}
            className="mt-8 max-w-md text-base md:text-lg text-plum-soft leading-relaxed">
            Dukung wirausaha muda! Belanja mudah, cepat, dan terhubung langsung ke WhatsApp.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.9, ease }}
            className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#katalog" data-testid="hero-cta-katalog"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D35D77] text-white px-7 py-4 text-sm font-semibold shadow-[0_14px_30px_-10px_rgba(211,93,119,0.7)] hover:bg-[#bf4d67] transition-colors">
              Jelajahi Katalog
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-[-45deg]" />
            </a>
            <span className="text-sm text-plum-soft">Pesan langsung via WhatsApp</span>
          </motion.div>
        </div>

        <motion.div
          onMouseMove={onMove}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease }}
          className="lg:col-span-5 relative h-[420px] sm:h-[520px] [perspective:1200px]"
          data-testid="hero-visual"
        >
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="absolute inset-0">
            <Frame src={photos[0]} testid="hero-photo-main" style={{ y: y1 }}
              className="left-[12%] top-0 w-[62%] h-[78%] rounded-t-full rounded-b-[2rem] border-[6px] border-white" />
            <Frame src={photos[1]} style={{ y: y2, translateZ: 60 }}
              className="right-0 bottom-4 w-[44%] h-[46%] rounded-full border-[6px] border-white" />
            <Frame src={photos[2]} style={{ translateZ: 30 }}
              className="left-0 bottom-0 w-[32%] h-[30%] rounded-[1.5rem] border-[5px] border-white" />
            <div className="absolute right-[6%] top-[6%] w-28 h-28 spin-slow" style={{ transform: "translateZ(80px)" }}>
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text fontSize="8.2" letterSpacing="1.6" fill="#B06A78" fontFamily="Plus Jakarta Sans" fontWeight="600">
                  <textPath href="#c">KARYA MAHASISWA · DIBUAT DENGAN CINTA · </textPath>
                </text>
              </svg>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
