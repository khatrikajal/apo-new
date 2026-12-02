import { useState } from 'react';
import { FAQ_ITEMS, ServiceCategory } from '../data/landingData';

interface FaqSectionProps {
  onOpenInquiry: (category?: ServiceCategory) => void;
}

export function FaqSection({ onOpenInquiry }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F7F9FC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Intro */}
          <div className="reveal lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt-600">
                04. Frequently Asked Questions
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink-900 [text-wrap:balance] sm:text-4xl">
                Clarity on How We Partner &amp; Deliver
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Direct answers covering our core service lines, engineering stack, regulated industry
                experience, government contracting, and career opportunities.
              </p>

              <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-ink-900">
                  Have a specific procurement or architecture inquiry?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Our solutions directors respond to enterprise RFP and technical scoping requests within
                  one business day.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('General Advisory')}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt-600 hover:text-cobalt-700 cursor-pointer"
                >
                  <span>Contact Solutions Team</span>
                  <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Expandable FAQ Items */}
          <div className="reveal lg:col-span-7">
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/90 bg-white px-6 shadow-sm sm:px-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${idx + 1}`;
                return (
                  <div key={item.id} className="faq-item" data-open={isOpen ? 'true' : 'false'}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="faq-trigger flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 cursor-pointer"
                    >
                      <span className="font-display text-lg font-semibold text-ink-900">
                        {item.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-ink-900">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <line className="faq-icon-v" x1="12" y1="5" x2="12" y2="19" />
                        </svg>
                      </span>
                    </button>
                    <div id={panelId} className="faq-content">
                      <div className="faq-inner">
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {item.answer.prefix}
                          {item.answer.parts.map((part, partIndex) =>
                            part.strong ? (
                              <strong key={partIndex}>{part.text}</strong>
                            ) : (
                              <span key={partIndex}>{part.text}</span>
                            )
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
