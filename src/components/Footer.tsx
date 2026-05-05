export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <span className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#6D5EF7] to-[#3B82F6] text-white text-sm font-bold">A</span>
              <span className="text-[15px] font-semibold tracking-tight">Aurevra</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/55">
              Intelligent commerce design for the brands of tomorrow. Built with restraint, obsessed with craft.
            </p>
          </div>
          {[
            { h: "Product", l: ["Features", "Solutions", "Pricing", "Changelog"] },
            { h: "Company", l: ["About", "Customers", "Careers", "Press"] },
            { h: "Resources", l: ["Insights", "Docs", "Community", "Support"] },
          ].map((c) => (
            <div key={c.h}>
              <p className="text-xs uppercase tracking-[0.25em] text-white/40">{c.h}</p>
              <ul className="mt-4 space-y-2.5">
                {c.l.map((x) => (
                  <li key={x}>
                    <a href="#" className="text-sm text-white/70 hover:text-white transition">{x}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/45">© {new Date().getFullYear()} Aurevra Studio. All rights reserved.</p>
          <div className="flex items-center gap-4 text-white/55">
            {["X", "in", "ig", "gh"].map((s) => (
              <a key={s} href="#" className="grid place-items-center w-8 h-8 rounded-full glass hover:text-white text-xs">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
