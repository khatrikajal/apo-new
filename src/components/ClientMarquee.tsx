function LogoSet() {
  return (
    <div className="flex items-center gap-16 pr-16">
      {/* TOYOTA */}
      <div className="flex items-center gap-2.5 opacity-80 transition-opacity hover:opacity-100">
        <svg
          className="h-6 w-9 text-slate-700"
          viewBox="0 0 64 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          aria-hidden="true"
        >
          <ellipse cx="32" cy="20" rx="25" ry="15" />
          <ellipse cx="32" cy="14" rx="14" ry="6" />
          <ellipse cx="32" cy="20" rx="6.5" ry="14" />
        </svg>
        <span className="font-display text-sm font-bold tracking-[0.14em] text-[#DC2626]">
          TOYOTA<sup className="text-[8px] text-slate-400">®</sup>
        </span>
      </div>

      {/* IBM */}
      <div className="flex items-center opacity-80 transition-opacity hover:opacity-100">
        <span
          className="font-display text-2xl font-extrabold tracking-[0.06em]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, #1D4ED8 0px, #1D4ED8 2.5px, transparent 2.5px, transparent 4.5px)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          IBM
        </span>
        <span className="ml-0.5 self-end pb-1 text-[8px] font-bold text-[#1D4ED8]">®</span>
      </div>

      {/* ADDITECH */}
      <div className="flex items-center opacity-80 transition-opacity hover:opacity-100">
        <span className="font-display text-xl font-black italic tracking-tight text-[#EA7B24]">A</span>
        <span className="-ml-0.5 font-display text-sm font-extrabold italic tracking-wider text-[#DC2626]">
          DDITECH
        </span>
      </div>

      {/* citibank */}
      <div className="relative flex items-baseline opacity-80 transition-opacity hover:opacity-100">
        <svg className="absolute -top-1.5 left-[13px] h-2.5 w-6 text-[#DC2626]" viewBox="0 0 28 10" fill="none" aria-hidden="true">
          <path d="M2 9C7 2 21 2 26 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="font-display text-xl font-semibold tracking-tight text-ink-900">citibank</span>
        <span className="ml-0.5 text-[8px] text-slate-400">®</span>
      </div>

      {/* alibris */}
      <div className="flex items-center gap-1.5 opacity-80 transition-opacity hover:opacity-100">
        <span className="font-display text-xl font-bold tracking-tight text-ink-900">alibris</span>
        <svg
          className="h-4 w-4 text-slate-700"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2V5z" />
          <path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8V5z" />
        </svg>
      </div>

      {/* TOYOTA (2nd occurrence in marquee set) */}
      <div className="flex items-center gap-2.5 opacity-80 transition-opacity hover:opacity-100">
        <svg
          className="h-6 w-9 text-slate-700"
          viewBox="0 0 64 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          aria-hidden="true"
        >
          <ellipse cx="32" cy="20" rx="25" ry="15" />
          <ellipse cx="32" cy="14" rx="14" ry="6" />
          <ellipse cx="32" cy="20" rx="6.5" ry="14" />
        </svg>
        <span className="font-display text-sm font-bold tracking-[0.14em] text-[#DC2626]">
          TOYOTA<sup className="text-[8px] text-slate-400">®</sup>
        </span>
      </div>
    </div>
  );
}

export function ClientMarquee() {
  return (
    <section
      aria-label="Trusted by enterprise partners"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F7F9FC] py-14 text-ink-900"
    >
      {/* Subtle Visual Transition from Dark Hero into Light Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#020306]/10 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4">
          <span aria-hidden="true" className="hidden h-px w-16 bg-slate-300/80 sm:block" />
          <p className="text-center font-mono text-xs font-medium tracking-[0.14em] text-slate-600">
            Trusted by Forward-Thinking{' '}
            <span className="text-[#EA7B24]">Enterprises &amp; Public Sector Leaders</span>
          </p>
          <span aria-hidden="true" className="hidden h-px w-16 bg-slate-300/80 sm:block" />
        </div>

        <div className="marquee-wrapper relative mt-9 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F7F9FC] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F7F9FC] to-transparent"
          />

          <div className="marquee-track items-center gap-16">
            <LogoSet />
            <div aria-hidden="true">
              <LogoSet />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
