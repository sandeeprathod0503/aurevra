import { Reveal } from "./Reveal";

function FloatingCard({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`glass-strong rounded-2xl p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative pt-32 sm:pt-40 pb-24 overflow-hidden noise">
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full blur-[120px] opacity-60 bg-[radial-gradient(circle_at_center,#6D5EF7_0%,transparent_60%)] animate-drift" />
        <div className="absolute top-[20%] -left-40 w-[500px] h-[500px] rounded-full blur-[100px] opacity-50 bg-[radial-gradient(circle_at_center,#3B82F6_0%,transparent_60%)] animate-float-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-50 bg-[radial-gradient(circle_at_center,#8B5CF6_0%,transparent_60%)] animate-drift" />
        <div className="absolute inset-0 grid-bg" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6D5EF7] shadow-[0_0_12px_#6D5EF7]" />
              New · Aurevra Insights v2 — Now in private beta
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-7 text-center font-semibold tracking-[-0.04em] text-[clamp(2.4rem,6vw,5.25rem)] leading-[1.02]">
            <span className="text-gradient">Turn your ecommerce brand</span>
            <br />
            <span className="text-gradient-accent">into a premium growth machine.</span>
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-6 mx-auto max-w-2xl text-center text-[17px] leading-relaxed text-white/65">
            Aurevra blends intelligent commerce design with real-time market signals — so you can
            see, sell and scale with the elegance of a luxury product launch.
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#cta"
              className="btn-shine inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-medium text-white bg-gradient-to-r from-[#6D5EF7] via-[#7C5CF6] to-[#3B82F6] shadow-[0_20px_60px_-15px_rgba(109,94,247,0.8)] hover:scale-[1.04] transition-transform"
            >
              Get Started Now
              <span aria-hidden>→</span>
            </a>
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-medium text-white/90 glass hover:bg-white/[0.07] transition"
            >
              <span className="grid place-items-center w-5 h-5 rounded-full bg-white/10">
                <svg width="9" height="9" viewBox="0 0 12 12" fill="white"><path d="M3 2l7 4-7 4z"/></svg>
              </span>
              View Demo
            </a>
          </div>
        </Reveal>

        <Reveal delay={420}>
          <div className="mt-14">
            <p className="text-center text-xs uppercase tracking-[0.25em] text-white/40">
              Trusted by modern brands
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
              {["Opal", "Dune", "Oasis", "Asterisk", "Eooks", "Lumen"].map((b) => (
                <span key={b} className="text-white/55 text-lg font-medium tracking-tight hover:text-white transition">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Floating dashboard preview */}
        <Reveal delay={520}>
          <div className="relative mt-20 mx-auto max-w-5xl">
            <div className="absolute -inset-x-10 -top-10 -bottom-10 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(109,94,247,0.35),transparent_60%)] blur-2xl" />
            <div className="glass-strong rounded-3xl p-3 sm:p-4 ring-glow">
              <div className="rounded-2xl bg-[#070B1A]/80 border border-white/5 overflow-hidden">
                {/* fake header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="text-[11px] text-white/40">aurevra.app/insights</span>
                  <span className="text-[11px] text-white/40">●  live</span>
                </div>
                <div className="grid grid-cols-12 gap-4 p-5">
                  <div className="col-span-12 md:col-span-4 space-y-3">
                    {[
                      { k: "Monthly Revenue", v: "$1.28M", d: "+18.4%" },
                      { k: "Conversion", v: "4.92%", d: "+0.8 pts" },
                      { k: "Avg Order", v: "$184.20", d: "+6.1%" },
                    ].map((m) => (
                      <div key={m.k} className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
                        <p className="text-[11px] uppercase tracking-wider text-white/45">{m.k}</p>
                        <p className="mt-1 text-2xl font-semibold text-white">{m.v}</p>
                        <p className="mt-1 text-[11px] text-emerald-300/90">{m.d} this week</p>
                      </div>
                    ))}
                  </div>
                  <div className="col-span-12 md:col-span-8 rounded-xl border border-white/8 bg-white/[0.03] p-4 min-h-[260px] relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-white/80">Performance · last 30 days</p>
                      <span className="text-[11px] text-white/40">USD</span>
                    </div>
                    <svg viewBox="0 0 600 200" className="mt-3 w-full h-[200px]">
                      <defs>
                        <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#6D5EF7" stopOpacity="0.6"/>
                          <stop offset="100%" stopColor="#6D5EF7" stopOpacity="0"/>
                        </linearGradient>
                        <linearGradient id="ls" x1="0" x2="1">
                          <stop offset="0%" stopColor="#22D3EE"/>
                          <stop offset="100%" stopColor="#6D5EF7"/>
                        </linearGradient>
                      </defs>
                      <path d="M0,150 C60,120 100,160 160,130 C220,100 260,140 320,90 C380,40 430,80 490,60 C540,45 580,70 600,55 L600,200 L0,200 Z" fill="url(#lg)"/>
                      <path d="M0,150 C60,120 100,160 160,130 C220,100 260,140 320,90 C380,40 430,80 490,60 C540,45 580,70 600,55" fill="none" stroke="url(#ls)" strokeWidth="2.5"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* floating chips */}
            <FloatingCard className="hidden md:flex absolute -left-10 top-24 items-center gap-2 animate-float-slow">
              <span className="h-7 w-7 rounded-md bg-gradient-to-br from-[#22D3EE] to-[#3B82F6]" />
              <div>
                <p className="text-[11px] text-white/50">New signal</p>
                <p className="text-xs text-white">Trend rising · Skincare</p>
              </div>
            </FloatingCard>
            <FloatingCard className="hidden md:flex absolute -right-8 bottom-16 items-center gap-2 animate-drift">
              <span className="h-7 w-7 rounded-md bg-gradient-to-br from-[#8B5CF6] to-[#6D5EF7]" />
              <div>
                <p className="text-[11px] text-white/50">AI Suggestion</p>
                <p className="text-xs text-white">+12% with bundle CTA</p>
              </div>
            </FloatingCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
