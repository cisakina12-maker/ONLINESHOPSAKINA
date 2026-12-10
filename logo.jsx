export const LogoMark = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="sk-rg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E0A9B0" />
        <stop offset="1" stopColor="#B06A78" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="23" fill="#FDE8ED" stroke="url(#sk-rg)" strokeWidth="1.5" />
    <path d="M24 9c5 6 5 12 0 15-5-3-5-9 0-15z" fill="#E87A90" />
    <path d="M31 30c-1.5-4-6-5-9-4s-5 4-2 6 9 2 9 6-6 5-10 2" fill="none" stroke="url(#sk-rg)" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="35" cy="14" r="1.8" fill="#D4AF37" />
  </svg>
);

export const Logo = () => (
  <a href="#top" className="flex items-center gap-2.5 group" data-testid="brand-logo">
    <LogoMark className="w-10 h-10 transition-transform duration-700 group-hover:rotate-[20deg]" />
    <span className="font-display text-2xl italic text-plum tracking-tight">sakina</span>
  </a>
);
