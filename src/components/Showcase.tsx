import { Reveal } from "./Reveal";

export function Showcase() {
  return (
    <section id="showcase" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px] bg-[radial-gradient(circle,rgba(59,130,246,0.25),transparent_60%)]" />
      </div>
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-white/45">Product Experience</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient">
            A command center for modern commerce.
          </h2>
          <p className="mt-5 text-white/65 leading-relaxed">
            One canvas to monitor every signal — revenue, retention, sentiment and supply.
            Designed with the restraint of a luxury product, the depth of an enterprise platform.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Live cohort & retention modeling",
              "AI-curated trend boards",
              "Beautiful, embeddable reports",
              "Designed for hand-off to brand teams",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm text-white/80">
                <span className="grid place-items-center w-5 h-5 rounded-full bg-gradient-to-br from-[#6D5EF7] to-[#3B82F6] text-[10px]">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex gap-3">
            <a href="#cta" className="btn-shine rounded-2xl px-5 py-3 text-sm font-medium bg-gradient-to-r from-[#6D5EF7] to-[#3B82F6] hover:scale-[1.03] transition">Explore the platform</a>
            <a href="#" className="rounded-2xl px-5 py-3 text-sm glass hover:bg-white/[0.07] transition">Read case study</a>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.35),transparent_60%)] blur-2xl" />
            <div className="glass-strong rounded-3xl p-4 ring-glow rotate-[-1deg] hover:rotate-0 transition-transform duration-700">
              <div className="rounded-2xl bg-[#070B1A] border border-white/5 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/45">Aurevra · Insights</p>
                    <p className="text-lg text-white font-semibold mt-1">Q4 Performance</p>
                  </div>
                  <span className="rounded-full px-3 py-1 text-[11px] glass text-white/80">Live</span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { k: "GMV", v: "$4.2M" },
                    { k: "AOV", v: "$192" },
                    { k: "CVR", v: "5.1%" },
                  ].map((c) => (
                    <div key={c.k} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-[10px] uppercase tracking-wider text-white/40">{c.k}</p>
                      <p className="text-white font-semibold mt-1">{c.v}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <svg viewBox="0 0 400 140" className="w-full h-[140px]">
                    <defs>
                      <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6"/>
                        <stop offset="100%" stopColor="#3B82F6"/>
                      </linearGradient>
                    </defs>
                    {[40, 60, 80, 50, 95, 70, 110, 85, 120, 95, 130, 100].map((h, i) => (
                      <rect key={i} x={10 + i * 32} y={140 - h} width="18" height={h} rx="4" fill="url(#bar)" opacity={0.3 + (i / 14)} />
                    ))}
                  </svg>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {["Web Business", "E-commerce Brands", "SaaS Startups", "Creative Studios"].map((t) => (
                    <div key={t} className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 text-xs text-white/75">
                      <span>{t}</span>
                      <span className="text-emerald-300/90">↗</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute -bottom-8 -left-6 glass-strong rounded-2xl px-4 py-3 animate-float-slow">
              <p className="text-[11px] text-white/50">Sentiment</p>
              <p className="text-sm text-white">Positive · 92%</p>
            </div>
            <div className="hidden md:block absolute -top-6 -right-4 glass-strong rounded-2xl px-4 py-3 animate-drift">
              <p className="text-[11px] text-white/50">New cohort</p>
              <p className="text-sm text-white">+2,481 buyers</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
