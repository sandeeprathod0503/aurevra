import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section id="cta" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="relative rounded-[2rem] p-[1.5px] bg-gradient-to-br from-[#6D5EF7]/80 via-[#8B5CF6]/30 to-[#3B82F6]/80">
            <div className="relative rounded-[calc(2rem-1.5px)] bg-[#070B1A] overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px] bg-[radial-gradient(circle,rgba(109,94,247,0.45),transparent_60%)]" />
              <div className="relative px-6 sm:px-12 py-20 text-center">
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">Aurevra · Premium</p>
                <h2 className="mt-4 mx-auto max-w-3xl text-4xl sm:text-6xl font-semibold tracking-[-0.04em] text-gradient">
                  Build a storefront that feels like a premium product launch.
                </h2>
                <p className="mt-5 mx-auto max-w-xl text-white/65">
                  Join the brands using Aurevra to design, measure and elevate every customer moment.
                </p>
                <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a href="#" className="btn-shine inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-medium bg-gradient-to-r from-[#6D5EF7] to-[#3B82F6] shadow-[0_20px_60px_-15px_rgba(109,94,247,0.8)] hover:scale-[1.04] transition">
                    Get Started Now <span aria-hidden>→</span>
                  </a>
                  <a href="#" className="inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm glass hover:bg-white/[0.07] transition">
                    Talk to founders
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
