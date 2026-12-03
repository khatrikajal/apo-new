import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const logoRowVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const logoVariants = {
  hidden: { opacity: 0, filter: 'blur(8px)', y: 9 },
  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.45 } },
};

const companies = [
  {
    name: 'Toyota',
    mark: (
      <div className="flex flex-col items-center gap-0.5 text-[#73777A]">
        <svg className="h-9 w-16" viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <ellipse cx="32" cy="20" rx="25" ry="15" />
          <ellipse cx="32" cy="14" rx="14" ry="6" />
          <ellipse cx="32" cy="20" rx="6.5" ry="14" />
        </svg>
        <span className="font-display text-[16px] font-extrabold leading-none tracking-wide text-[#D71920]">TOYOTA</span>
      </div>
    ),
  },
  {
    name: 'IBM',
    mark: (
      <div className="flex items-end text-[#1D4ED8]">
        <span className="font-display text-[42px] font-black leading-none tracking-[0.03em]" style={{ backgroundImage: 'repeating-linear-gradient(to bottom, #1D4ED8 0px, #1D4ED8 3px, transparent 3px, transparent 5px)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>IBM</span>
        <span className="pb-1 text-[9px] font-bold">®</span>
      </div>
    ),
  },
  {
    name: 'Additech',
    mark: (
      <div className="flex items-center gap-1 whitespace-nowrap">
        <svg className="h-7 w-9 shrink-0" viewBox="0 0 38 30" aria-hidden="true">
          <path d="M1 2 37 13 1 28 10 15Z" fill="#F2C300" />
          <path d="m1 2 20 12-11 1Z" fill="#E5B600" />
        </svg>
        <span className="font-display text-[23px] font-black italic leading-none tracking-tight text-[#D71920]">ADDITECH</span>
      </div>
    ),
  },
  {
    name: 'Citibank',
    mark: (
      <div className="relative flex items-baseline whitespace-nowrap text-[#004B87]">
        <svg className="absolute -top-2 left-[27px] h-3.5 w-10 text-[#D71920]" viewBox="0 0 40 12" fill="none" aria-hidden="true">
          <path d="M2 11C10 1 30 1 38 11" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="font-display text-[34px] font-semibold leading-none tracking-[-0.07em]">citi</span>
        <span className="font-display text-[34px] font-light leading-none tracking-[-0.07em]">bank</span>
      </div>
    ),
  },
  {
    name: 'Alibris',
    mark: (
      <div className="flex items-center gap-1.5 whitespace-nowrap text-[#666A6D]">
        <span className="font-display text-[32px] font-bold leading-none tracking-[-0.07em]">alibris</span>
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2V5z" />
          <path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8V5z" />
        </svg>
      </div>
    ),
  },
];

export function ClientMarquee() {
  const [logoSet, setLogoSet] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const intervalId = window.setInterval(() => setLogoSet((set) => (set + 1) % companies.length), 2400);
    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  const visibleCompanies = companies.map((_, index) => companies[(index + logoSet) % companies.length]);

  return (
    <section aria-label="Trusted by enterprise partners" className="relative overflow-hidden border-b border-slate-200/80 bg-[#F1F5F4] py-9 text-ink-900 sm:py-11">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
        <p className="shrink-0 text-center font-display text-lg font-semibold tracking-tight text-slate-800 lg:w-44 lg:text-left">
          Trusted by the best
        </p>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={logoSet}
              variants={logoRowVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
              exit="exit"
              className="grid min-h-[82px] grid-cols-2 items-center justify-items-center gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8"
            >
              {visibleCompanies.map((company) => (
                <motion.div
                  key={`${logoSet}-${company.name}`}
                  variants={logoVariants}
                  role="img"
                  aria-label={company.name}
                  className="flex min-w-0 items-center justify-center px-1 py-2"
                >
                  {company.mark}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
