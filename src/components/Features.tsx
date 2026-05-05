import { Reveal } from "./Reveal";

const features = [
  {
    title: "Smart Store Insights",
    desc: "Real-time signals from your storefront, surfaced as elegant, decision-ready briefs.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>
    ),
    span: "md:col-span-2",
  },
  {
    title: "Conversion Optimization",
    desc: "Tune flows, copy and CTAs with measurable lift — no guesswork.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2v20M5 9l7-7 7 7M5 15l7 7 7-7"/></svg>
    ),
    span: "",
  },
  {
    title: "AI Product Discovery",
    desc: "A taste-aware engine that surfaces what your audience is about to want.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
    ),
    span: "",
  },
  {
    title: "Performance Analytics",
    desc: "Cinematic dashboards that make the next move feel obvious.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 14v3M12 9v8M17 5v12"/></svg>
    ),
    span: "md:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-white/45">Features</p>
          <h2 className="mt-3 max-w-3xl text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient">
            Built for brands that refuse to look ordinary.
          </h2>
          <p className="mt-4 max-w-xl text-white/60">
            Every surface, every interaction — engineered to feel premium, fast and deeply intentional.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} className={f.span}>
              <div className="group relative h-full rounded-3xl glass-strong p-7 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(109,94,247,0.35),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative flex items-center gap-3">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/10 text-white">
                    {f.icon}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight">{f.title}</h3>
                </div>
                <p className="relative mt-4 text-sm leading-relaxed text-white/65">{f.desc}</p>
                <div className="relative mt-8 flex items-center gap-2 text-xs text-white/50 group-hover:text-white transition">
                  Learn more <span aria-hidden>→</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
