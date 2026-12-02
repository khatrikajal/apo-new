import { useEffect, useRef, useState } from 'react';
import { HIGHLIGHTS, StatHighlight } from '../data/landingData';

function AnimatedStat({ stat }: { stat: StatHighlight }) {
  const [displayValue, setDisplayValue] = useState(stat.target);
  const elRef = useRef<HTMLParagraphElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setDisplayValue(stat.target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated.current) return;
          hasAnimated.current = true;
          const duration = 900;
          const startTime = performance.now();

          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(stat.target * eased));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplayValue(stat.target);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.target]);

  return (
    <p
      ref={elRef}
      className={`font-display text-4xl font-extrabold tracking-tight sm:text-5xl tabular-nums ${stat.accentClass}`}
    >
      <span>
        {displayValue.toLocaleString()}
        {stat.suffix}
      </span>
    </p>
  );
}

export function HighlightsSection() {
  return (
    <section id="highlights" className="border-b border-slate-200/80 bg-white py-20 text-ink-900 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 border-b border-slate-200 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt-600">
              03. Company Highlights
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 [text-wrap:balance] sm:text-4xl">
              Measured Scale &amp; Proven Delivery
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Every engagement is tracked against strict operational SLAs, long-term client retention,
            and verifiable business outcomes.
          </p>
        </div>

        {/* 4 Statistics Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {HIGHLIGHTS.map((stat, index) => {
            const paddingClass =
              index === 0
                ? 'lg:pr-8'
                : index === HIGHLIGHTS.length - 1
                  ? 'lg:pl-8'
                  : 'lg:px-8';

            return (
              <div key={stat.id} className={`reveal ${paddingClass}`}>
                <AnimatedStat stat={stat} />
                <p className="mt-3 text-sm font-semibold text-ink-900">{stat.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
