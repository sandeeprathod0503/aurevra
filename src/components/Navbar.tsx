import { useEffect, useState } from "react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#showcase" },
  { label: "Insights", href: "#benefits" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 transition-all duration-500 ${
            scrolled ? "glass-strong h-14 shadow-2xl" : "bg-transparent h-16"
          }`}
        >
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="relative grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#6D5EF7] to-[#3B82F6] glow-primary">
              <span className="absolute inset-[2px] rounded-md bg-[#0A1022]/70 backdrop-blur" />
              <span className="relative text-[13px] font-bold tracking-tight text-white">A</span>
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-white">
              Aurevra
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm text-white/70">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="hover:text-white transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gradient-to-r after:from-[#6D5EF7] after:to-[#3B82F6] hover:after:w-full after:transition-all"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="text-sm text-white/70 hover:text-white transition">Sign in</a>
            <a
              href="#cta"
              className="btn-shine inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6D5EF7] to-[#3B82F6] shadow-[0_10px_30px_-10px_rgba(109,94,247,0.7)] hover:scale-[1.03] transition-transform"
            >
              Book a Demo
              <span aria-hidden>→</span>
            </a>
          </div>

          <button
            aria-label="Menu"
            className="md:hidden text-white/80 p-2 rounded-lg glass"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-white/80 hover:text-white text-sm">
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              className="mt-2 inline-flex justify-center rounded-xl px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6D5EF7] to-[#3B82F6]"
            >
              Book a Demo
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
