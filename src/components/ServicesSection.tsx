import { SERVICES, ServiceCategory } from '../data/landingData';

interface ServicesSectionProps {
  onSelectService: (category: ServiceCategory) => void;
}

function ServiceIllustration({ id }: { id: string }) {
  if (id === 'staffing') {
    return (
      <svg viewBox="0 0 260 96" className="h-auto w-full" fill="none" aria-hidden="true">
        <rect x="8" y="16" width="68" height="64" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
        <circle cx="42" cy="38" r="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M26 64C26 57.5 33 53 42 53C51 53 58 57.5 58 64" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />

        <path d="M76 48H98" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="98" y="16" width="68" height="64" rx="8" fill="#0B1324" />
        <circle cx="132" cy="38" r="10" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.5" />
        <path d="M116 64C116 57.5 123 53 132 53C141 53 148 57.5 148 64" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" />

        <path d="M166 48H188" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="188" y="16" width="64" height="64" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
        <rect x="200" y="32" width="40" height="6" rx="3" fill="#2563EB" />
        <rect x="200" y="45" width="32" height="6" rx="3" fill="#CBD5E1" />
        <rect x="200" y="58" width="24" height="6" rx="3" fill="#E2E8F0" />
      </svg>
    );
  }

  if (id === 'mobility') {
    return (
      <svg viewBox="0 0 260 96" className="h-auto w-full" fill="none" aria-hidden="true">
        <rect x="16" y="14" width="136" height="68" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
        <rect x="28" y="26" width="52" height="8" rx="3" fill="#0B1324" />
        <rect x="28" y="40" width="112" height="6" rx="3" fill="#E2E8F0" />
        <rect x="28" y="52" width="84" height="6" rx="3" fill="#E2E8F0" />
        <rect x="28" y="64" width="44" height="8" rx="3" fill="#0D9488" />

        <path d="M158 48H182" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="184" y="10" width="52" height="76" rx="9" fill="#0B1324" stroke="#334155" />
        <rect x="193" y="22" width="34" height="18" rx="4" fill="#134E4A" />
        <path d="M200 31L206 36L219 25" stroke="#5EEAD4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="193" y="48" width="34" height="5" rx="2.5" fill="#334155" />
        <rect x="193" y="58" width="24" height="5" rx="2.5" fill="#334155" />
        <circle cx="210" cy="76" r="2.5" fill="#64748B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 96" className="h-auto w-full" fill="none" aria-hidden="true">
      <rect x="14" y="12" width="232" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
      <rect x="26" y="22" width="60" height="7" rx="3" fill="#0B1324" />
      <rect x="196" y="22" width="38" height="7" rx="3" fill="#DBEAFE" />

      <rect x="26" y="42" width="14" height="30" rx="2" fill="#E2E8F0" />
      <rect x="46" y="34" width="14" height="38" rx="2" fill="#93C5FD" />
      <rect x="66" y="46" width="14" height="26" rx="2" fill="#E2E8F0" />
      <rect x="86" y="28" width="14" height="44" rx="2" fill="#2563EB" />
      <rect x="106" y="38" width="14" height="34" rx="2" fill="#0D9488" />

      <rect x="138" y="40" width="96" height="6" rx="3" fill="#F1F5F9" />
      <rect x="138" y="40" width="72" height="6" rx="3" fill="#0B1324" />
      <rect x="138" y="54" width="96" height="6" rx="3" fill="#F1F5F9" />
      <rect x="138" y="54" width="54" height="6" rx="3" fill="#2563EB" />
      <rect x="138" y="68" width="96" height="6" rx="3" fill="#F1F5F9" />
      <rect x="138" y="68" width="84" height="6" rx="3" fill="#0D9488" />
    </svg>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-y border-slate-200/80 bg-[#F7F9FC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt-600">
              02. Our Services
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 [text-wrap:balance] sm:text-4xl">
              Core Enterprise Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Three integrated practice areas engineered to power modern talent acquisition, mobile
            ecosystems, and unified workforce management.
          </p>
        </div>

        {/* 3 Custom Service Cards */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const hoverBorderClass =
              service.accentColor === 'cobalt'
                ? 'hover:border-cobalt-500/40'
                : service.accentColor === 'teal'
                  ? 'hover:border-tealaccent-500/40'
                  : 'hover:border-ink-900/30';

            const titleHoverClass =
              service.accentColor === 'teal'
                ? 'group-hover:text-tealaccent-600'
                : 'group-hover:text-cobalt-600';

            const markerColor =
              service.accentColor === 'cobalt'
                ? 'bg-cobalt-600'
                : service.accentColor === 'teal'
                  ? 'bg-tealaccent-500'
                  : 'bg-ink-900';

            return (
              <article
                key={service.id}
                id={service.anchorId}
                className={`reveal group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 ${hoverBorderClass}`}
              >
                <div>
                  {/* Custom 2D Visual Header */}
                  <div className="mb-7 overflow-hidden rounded-xl border border-slate-100 bg-slate-50/90 p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-slate-500">
                        {service.code}
                      </span>
                    </div>
                    <ServiceIllustration id={service.id} />
                  </div>

                  <h3 className={`font-display text-2xl font-bold text-ink-900 transition-colors ${titleHoverClass}`}>
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${markerColor}`} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.category)}
                    className={`inline-flex items-center gap-2 text-sm font-semibold text-ink-900 transition-colors cursor-pointer whitespace-nowrap ${titleHoverClass}`}
                  >
                    <span>{service.ctaLabel}</span>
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
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
