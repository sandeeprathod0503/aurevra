import { useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "What is Aurevra exactly?",
    a: "Aurevra is a market intelligence and design platform for ecommerce brands that want to look — and convert — like a premium product.",
  },
  {
    q: "Do I need a designer to use it?",
    a: "No. Every component is shipped at studio quality out of the box. You'll feel like you have a creative director on retainer.",
  },
  {
    q: "How fast can we get started?",
    a: "Most teams are live in under an afternoon. Bring your storefront, we bring the polish.",
  },
  {
    q: "Will it work with my existing stack?",
    a: "Aurevra is platform-agnostic. Shopify, custom Next.js, headless commerce — we plug in cleanly.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Every plan starts with a 14-day premium trial — no credit card required.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-4xl px-4">
        <Reveal>
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-white/45">FAQ</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient">
              Quietly answered.
            </h2>
          </div>
        </Reveal>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div
                  className={`rounded-2xl glass-strong overflow-hidden transition-all ${
                    isOpen ? "ring-1 ring-[#6D5EF7]/40" : ""
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between text-left px-6 py-5"
                  >
                    <span className="text-[15px] font-medium text-white">{f.q}</span>
                    <span
                      className={`grid place-items-center w-8 h-8 rounded-full glass transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm text-white/65 leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
