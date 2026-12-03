import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const serviceSlides = [
  {
    title: 'IT Consulting',
    image: '/images/about-consulting.svg',
    alt: 'Technology team collaborating around a workstation',
  },
  {
    title: 'Cloud Solutions',
    image: '/images/about-cloud.svg',
    alt: 'Cloud infrastructure server racks',
  },
  {
    title: 'AI & Data Analytics',
    image: '/images/about-analytics.svg',
    alt: 'Laptop displaying a software development workspace',
  },
  {
    title: 'Cybersecurity',
    image: '/images/about-security.svg',
    alt: 'Abstract digital security network visualization',
  },
];

export function AboutSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const intervalId = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % serviceSlides.length),
      5000
    );
    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  const changeSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + serviceSlides.length) % serviceSlides.length);
  };

  return (
    <section id="about" className="overflow-hidden border-y border-slate-200/80 bg-[#F7F9FC] py-20 text-ink-900 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Animated image stack, inspired by Aceternity animated testimonials. */}
        <div className="reveal order-2 lg:order-1 lg:col-span-5">
          <div className="relative mx-auto aspect-[0.93] w-full max-w-[490px]">
            <div aria-hidden="true" className="absolute inset-4 translate-x-5 translate-y-5 rounded-[28px] bg-blue-200/70" />
            <div aria-hidden="true" className="absolute inset-2 translate-x-2.5 translate-y-2.5 rounded-[28px] bg-indigo-200/70" />

            <AnimatePresence initial={false} mode="sync">
              {[2, 1, 0].map((depth) => {
                const slide = serviceSlides[(activeSlide + depth) % serviceSlides.length];
                const isActive = depth === 0;
                return (
                  <motion.div
                    key={`${activeSlide}-${depth}`}
                    initial={{ opacity: 0, x: 48, scale: 0.9, rotate: 4 }}
                    animate={{
                      opacity: isActive ? 1 : 0.36,
                      x: depth * 12,
                      y: depth * 12,
                      scale: 1 - depth * 0.055,
                      rotate: depth * 1.5,
                    }}
                    exit={{ opacity: 0, x: -36, scale: 0.92, rotate: -3 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 overflow-hidden rounded-[28px] bg-slate-900 shadow-[0_24px_70px_rgba(15,23,42,0.2)]"
                    style={{ zIndex: 3 - depth }}
                    aria-hidden={!isActive}
                  >
                    <img
                      src={slide.image}
                      alt={isActive ? slide.alt : ''}
                      className="h-full w-full object-cover"
                      loading={isActive ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071225]/90 via-[#071225]/10 to-transparent" />
                    {isActive && (
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
                          Apokrin LLC · Technology solutions
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{slide.title}</h3>
                        <div className="mt-5 flex items-center gap-2" aria-label={`Image ${activeSlide + 1} of ${serviceSlides.length}`}>
                          {serviceSlides.map((item, index) => (
                            <span
                              key={item.title}
                              className={`h-1.5 rounded-full transition-all ${index === activeSlide ? 'w-7 bg-white' : 'w-1.5 bg-white/50'}`}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-7 flex justify-center gap-3 lg:justify-start">
            <button
              type="button"
              onClick={() => changeSlide(-1)}
              aria-label="Previous technology image"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <svg className="h-4 w-4 rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" /></svg>
            </button>
            <button
              type="button"
              onClick={() => changeSlide(1)}
              aria-label="Next technology image"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" /></svg>
            </button>
          </div>
        </div>

        {/* Copy transcribed from the supplied About Us reference image. */}
        <div className="reveal order-1 lg:order-2 lg:col-span-7">
          <span className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt-600">01. About Us</span>

          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-[1.15] tracking-tight text-ink-900 [text-wrap:balance] sm:text-4xl">
            Empowering Digital Transformation Through{' '}
            <span className="text-cobalt-600">Intelligent IT Solutions</span>
          </h2>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Apokrin LLC delivers innovative IT solutions and intelligent technology services to help businesses grow, streamline operations, and stay competitive. We specialize in IT consulting, cloud solutions, AI-driven transformation, data analytics, cybersecurity, and scalable infrastructure. Our tailored strategies empower organizations to solve complex challenges, modernize systems, and embrace digital transformation with confidence. With Apokrin LLC as your technology partner, you gain future-ready solutions designed to drive sustainable success in today’s evolving market.
          </p>

          <a href="#services" className="group mt-8 inline-flex items-center gap-2.5 rounded-lg border border-ink-900 bg-white px-6 py-3 text-sm font-semibold text-ink-900 transition-all duration-200 hover:bg-ink-900 hover:text-white">
            Learn More About Us
            <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z" clipRule="evenodd" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
