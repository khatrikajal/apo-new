export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Header & 2D Systems Blueprint */}
          <div className="reveal lg:col-span-5">
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt-600">
              01. About Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink-900 [text-wrap:balance] sm:text-4xl">
              Engineered for Organizations That Cannot Afford Friction.
            </h2>

            {/* Supporting 2D Technology Visual */}
            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] tracking-wider text-slate-500">
                  Delivery Model
                </span>
                <span className="font-mono text-[11px] font-medium text-cobalt-700">
                  Enterprise Grade
                </span>
              </div>
              <svg viewBox="0 0 360 150" className="h-auto w-full" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="8" y="14" width="100" height="52" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
                <text x="20" y="37" fill="#0B1324" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">
                  Advisory
                </text>
                <text x="20" y="52" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  STRATEGY
                </text>

                <path d="M108 40H130" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />

                <rect x="130" y="14" width="100" height="52" rx="8" fill="#0B1324" />
                <text x="142" y="37" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">
                  Engineering
                </text>
                <text x="142" y="52" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  EXECUTION
                </text>

                <path d="M230 40H252" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />

                <rect x="252" y="14" width="100" height="52" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
                <text x="264" y="37" fill="#0B1324" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">
                  Scale
                </text>
                <text x="264" y="52" fill="#0D9488" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  GOVERNANCE
                </text>

                {/* Bottom Continuous Timeline */}
                <line x1="16" y1="106" x2="344" y2="106" stroke="#CBD5E1" strokeWidth="1.5" />
                <circle cx="58" cy="106" r="5" fill="#2563EB" />
                <circle cx="180" cy="106" r="5" fill="#0B1324" />
                <circle cx="302" cy="106" r="5" fill="#0D9488" />
                <text x="58" y="128" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  DISCOVERY
                </text>
                <text x="180" y="128" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  DEPLOYMENT
                </text>
                <text x="302" y="128" textAnchor="middle" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  CONTINUITY
                </text>
              </svg>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="reveal flex flex-col justify-center lg:col-span-7">
            <p className="font-display text-xl font-medium leading-relaxed text-ink-900 sm:text-2xl">
              For nearly two decades, ApexGrid Technologies has partnered with Fortune 500 enterprises and
              public-sector agencies to modernize how people, mobile systems, and human capital operate
              together.
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                We bridge the gap between high-stakes enterprise architecture and day-to-day workforce
                execution. Rather than deploying disconnected point solutions, our teams combine deep domain
                engineering with rigorous governance—ensuring every platform and talent engagement delivers
                measurable operational continuity.
              </p>
              <p>
                From compliant federal contracting environments to distributed global enterprises, our
                multidisciplinary specialists bring clarity to complex transformations.
              </p>
            </div>

            {/* Key Pillars Row */}
            <div className="mt-8 grid gap-5 border-t border-slate-200 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-bold text-ink-900">Security-First Architecture</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Built to meet strict enterprise compliance, auditability, and data residency standards.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-ink-900">Cross-Border Delivery</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Dedicated engineering and staffing hubs synchronized across North America, Europe, and APAC.
                </p>
              </div>
            </div>

            {/* Learn More Button */}
            <div className="mt-9">
              <a
                href="#services"
                className="group inline-flex items-center gap-2.5 rounded-lg border border-ink-900 bg-white px-6 py-3 text-sm font-semibold text-ink-900 transition-all duration-200 hover:bg-ink-900 hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Learn More</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
