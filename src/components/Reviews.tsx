import { Reveal } from "./Reveal";

const reviews = [
  {
    q: "Aurevra made our brand feel ten years ahead overnight. Conversions followed.",
    n: "Maya Aren",
    r: "Founder, Lumen Atelier",
    init: "MA",
  },
  {
    q: "We replaced four tools with Aurevra and the team finally stopped arguing about dashboards.",
    n: "Daniel Choi",
    r: "Head of Growth, Northwave",
    init: "DC",
  },
  {
    q: "It's the first analytics product I'd actually screenshot for a moodboard.",
    n: "Sabin Adhikari",
    r: "Creative Director, Dune Studio",
    init: "SA",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-[#8B5CF6]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21l1.18-6.88-5-4.87 6.91-1.01z"/></svg>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-[0.25em] text-white/45">Reviews</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient">
              Loved by brands with taste.
            </h2>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <Reveal key={r.n} delay={i * 100}>
              <div className="h-full rounded-3xl glass-strong p-7 hover:-translate-y-1 transition-transform">
                <Stars />
                <p className="mt-4 text-[15px] leading-relaxed text-white/85">"{r.q}"</p>
                <div className="mt-7 flex items-center gap-3">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-gradient-to-br from-[#6D5EF7] to-[#3B82F6] text-sm font-semibold">{r.init}</span>
                  <div>
                    <p className="text-sm font-medium">{r.n}</p>
                    <p className="text-xs text-white/55">{r.r}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
