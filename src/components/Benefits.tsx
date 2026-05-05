import { Reveal } from "./Reveal";

const benefits = [
  { k: "+38%", t: "Average lift in conversions for brands using Aurevra in their first 90 days." },
  { k: "2.4×", t: "Faster decision cycles with curated signals and zero dashboard fatigue." },
  { k: "92%", t: "Of customers say Aurevra elevated how their brand looks and feels." },
];

const items = [
  { t: "Increase trust with luxury-grade visuals", d: "Premium glass surfaces, refined motion and editorial typography elevate every touchpoint." },
  { t: "Guide users faster with cleaner flow", d: "We strip noise from your funnel so the next step is always the obvious one." },
  { t: "Improve conversions with focused CTAs", d: "Every screen is engineered around a single decision — designed to convert." },
];

export function Benefits() {
  return (
    <section id="benefits" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.k} className="rounded-3xl glass-strong p-7 hover:-translate-y-1 transition-transform">
                <p className="text-5xl font-semibold tracking-[-0.04em] text-gradient-accent">{b.k}</p>
                <p className="mt-3 text-sm text-white/65 leading-relaxed">{b.t}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-white/45">Why Aurevra</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient">
              The details people feel, even when they can't name them.
            </h2>
            <p className="mt-5 text-white/65 leading-relaxed">
              Most platforms optimize for clicks. Aurevra optimizes for the entire emotional arc of a
              purchase — from the first glance to the unboxing.
            </p>
          </Reveal>
          <div className="space-y-4">
            {items.map((i, idx) => (
              <Reveal key={i.t} delay={idx * 80}>
                <div className="rounded-2xl glass p-6 hover:bg-white/[0.06] transition-colors">
                  <div className="flex items-start gap-4">
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#6D5EF7] to-[#3B82F6] text-white text-sm font-semibold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold">{i.t}</h3>
                      <p className="mt-1.5 text-sm text-white/60">{i.d}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
