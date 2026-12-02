import { useEffect, useRef, useState } from 'react';
import { ServiceCategory } from '../data/landingData';
import { BlinkingSquaresBackground } from './BlinkingSquaresBackground';
import { BrandLogo } from './BrandLogo';
import { HeroCloudVisual } from './HeroCloudVisual';

interface HeroSectionProps {
  onOpenInquiry: (category?: ServiceCategory) => void;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const sectionRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Direct DOM refs for zero-rerender 60fps scroll-linked scrubbing
  const ribbonsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const innerContentRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMedia = () => {
      setIsDesktop(desktopMq.matches);
      setPrefersReducedMotion(motionMq.matches);
    };
    updateMedia();
    desktopMq.addEventListener('change', updateMedia);
    motionMq.addEventListener('change', updateMedia);
    return () => {
      desktopMq.removeEventListener('change', updateMedia);
      motionMq.removeEventListener('change', updateMedia);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const enableScrollAnim = isDesktop && !prefersReducedMotion;

  const cardGlowRef = useRef<HTMLDivElement>(null);

  // Reversible, fast single-scroll pinned animation (0% floating <-> 100% full-viewport)
  useEffect(() => {
    if (!enableScrollAnim) {
      [
        ribbonsRef,
        cardRef,
        cardGlowRef,
        surfaceRef,
        borderRef,
        innerContentRef,
        cloudRef,
        textRef,
      ].forEach((ref) => {
        if (ref.current) ref.current.removeAttribute('style');
      });
      return;
    }

    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let isSnapping = false;
    let snapCooldownUntil = 0;

    // Timed cubic-out animation state for crisp single-scroll expansion/collapse
    let tweenActive = false;
    let tweenStartTime = 0;
    let tweenFrom = 0;
    let tweenTo = 0;
    const TWEEN_DURATION_MS = 340;

    const applyProgress = (p: number) => {
      const clamped = clamp(p, 0, 1);

      // 1. Main card dimensions: narrower initial card shifted closer to left with generous right margin
      const widthVw = lerp(68, 100, clamped);
      const maxWidthPx = lerp(940, 2560, clamped);
      const heightSvh = lerp(78, 100, clamped);
      const cardShiftX = lerp(-7.5, 0, clamped);
      const radiusPx = clamped < 0.9 ? lerp(24, 6, clamped / 0.9) : lerp(6, 0, (clamped - 0.9) / 0.1);
      const borderOpacity = clamped < 0.8 ? lerp(1, 0.35, clamped / 0.8) : lerp(0.35, 0, (clamped - 0.8) / 0.2);
      const padX = lerp(34, 56, clamped);
      const padY = lerp(26, 42, clamped);

      if (cardRef.current) {
        cardRef.current.style.width = `${widthVw}vw`;
        cardRef.current.style.maxWidth = `${maxWidthPx}px`;
        cardRef.current.style.height = `${heightSvh}svh`;
        cardRef.current.style.minHeight = '540px';
        cardRef.current.style.transform = `translate3d(${cardShiftX}vw, 0, 0)`;
      }

      if (cardGlowRef.current) {
        cardGlowRef.current.style.borderRadius = `${radiusPx}px`;
        cardGlowRef.current.style.opacity = `${borderOpacity}`;
      }

      if (surfaceRef.current) {
        surfaceRef.current.style.borderRadius = `${radiusPx}px`;
      }

      if (borderRef.current) {
        borderRef.current.style.borderRadius = `${radiusPx}px`;
        borderRef.current.style.opacity = `${borderOpacity}`;
      }

      if (innerContentRef.current) {
        innerContentRef.current.style.paddingLeft = `${padX}px`;
        innerContentRef.current.style.paddingRight = `${padX}px`;
        innerContentRef.current.style.paddingTop = `${padY}px`;
        innerContentRef.current.style.paddingBottom = `${padY}px`;
      }

      // 2. Background ribbons gradually recede as card reaches full viewport
      if (ribbonsRef.current) {
        const ribbonOpacity =
          clamped < 0.85 ? lerp(1, 0.14, clamped / 0.85) : lerp(0.14, 0.04, (clamped - 0.85) / 0.15);
        const ribbonScale = lerp(1, 1.07, clamped);
        ribbonsRef.current.style.opacity = `${ribbonOpacity}`;
        ribbonsRef.current.style.transform = `scale(${ribbonScale})`;
      }

      // 3. Enlarged cloud infrastructure sits larger & lower, overlapping left & bottom edges at 0%
      //    and glides smoothly completely inside the expanded full-screen hero at 100%
      if (cloudRef.current) {
        const cx = lerp(-22, -2, clamped);
        const cy = lerp(24, 3, clamped);
        const cScale = lerp(1.38, 1.12, clamped);
        cloudRef.current.style.transform = `translate3d(${cx}%, ${cy}%, 0) scale(${cScale})`;
      }

      // 4. Right-side text sits tightly beside the cloud at 0% and opens gracefully at 100%
      if (textRef.current) {
        const tx = lerp(-10, 14, clamped);
        textRef.current.style.transform = `translate3d(${tx}px, 0, 0)`;
      }
    };

    const getScrollableDistance = (): number => {
      const section = sectionRef.current;
      if (!section) return 0;
      return Math.max(section.offsetHeight - window.innerHeight, 0);
    };

    const computeScrollProgress = (): number => {
      const section = sectionRef.current;
      if (!section) return 0;
      const rect = section.getBoundingClientRect();
      const scrollableDistance = getScrollableDistance();
      if (scrollableDistance <= 0) return 0;
      return clamp(-rect.top / scrollableDistance, 0, 1);
    };

    const tick = (now: number) => {
      if (tweenActive) {
        const elapsed = now - tweenStartTime;
        const t = clamp(elapsed / TWEEN_DURATION_MS, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        currentProgress = lerp(tweenFrom, tweenTo, eased);
        applyProgress(currentProgress);

        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          currentProgress = tweenTo;
          targetProgress = tweenTo;
          applyProgress(currentProgress);
          tweenActive = false;
          isSnapping = false;
          rafId = 0;
        }
        return;
      }

      const delta = targetProgress - currentProgress;
      if (Math.abs(delta) > 0.001) {
        currentProgress += delta * 0.36;
        applyProgress(currentProgress);
        rafId = requestAnimationFrame(tick);
      } else {
        currentProgress = targetProgress;
        applyProgress(currentProgress);
        rafId = 0;
      }
    };

    const triggerSnap = (toProgress: 0 | 1) => {
      const scrollableDistance = getScrollableDistance();
      if (scrollableDistance <= 0) return;

      isSnapping = true;
      snapCooldownUntil = performance.now() + 420;
      tweenActive = true;
      tweenStartTime = performance.now();
      tweenFrom = currentProgress;
      tweenTo = toProgress;
      targetProgress = toProgress;

      // Sync scrollY immediately while sticky hero stays pinned seamlessly at top: 0
      window.scrollTo({ top: toProgress === 1 ? scrollableDistance : 0, behavior: 'instant' });

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const scrollableDistance = getScrollableDistance();
      if (scrollableDistance <= 0) return;

      // Absorb residual momentum while a single-scroll snap is finishing
      if (now < snapCooldownUntil) {
        if (window.scrollY <= scrollableDistance + 16) {
          e.preventDefault();
        }
        return;
      }

      // Single scroll DOWN at hero top -> fast full expansion to 100%
      if (e.deltaY > 4 && window.scrollY < scrollableDistance - 6 && currentProgress < 0.95) {
        e.preventDefault();
        triggerSnap(1);
        return;
      }

      // Single scroll UP while at expanded hero -> fast collapse back to floating card (0%)
      if (e.deltaY < -4 && window.scrollY <= scrollableDistance + 14 && currentProgress > 0.05) {
        e.preventDefault();
        triggerSnap(0);
      }
    };

    const onScrollOrResize = () => {
      if (isSnapping) return;
      tweenActive = false;
      targetProgress = computeScrollProgress();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Sync immediately to initial scroll position
    targetProgress = computeScrollProgress();
    currentProgress = targetProgress;
    applyProgress(currentProgress);

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enableScrollAnim]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`relative w-full bg-[#02050D] text-white ${
        enableScrollAnim ? 'h-[118svh]' : 'min-h-[100svh]'
      }`}
    >
      {/* Sticky Pinned Viewport Container during 0-100% Scroll Expansion */}
      <div
        className={
          enableScrollAnim
            ? 'sticky top-0 flex h-[100svh] min-h-[620px] w-full items-center justify-center overflow-hidden bg-[#02050D]'
            : 'relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#02050D] py-10'
        }
      >
        {/* Outer Background Layer: Electric-Blue Shining Blinking Squares Grid */}
        <div
          ref={ribbonsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        >
          <BlinkingSquaresBackground squareSize={26} gap={8} />
        </div>

        {/* MAIN EXPANDING HERO CARD CONTAINER (shifted slightly left at 0%, overflow-visible so Cloud breaks outside) */}
        <div
          ref={cardRef}
          className={`relative z-10 overflow-visible will-change-transform ${
            enableScrollAnim
              ? 'w-[68vw] max-w-[940px] h-[78svh] min-h-[540px]'
              : 'w-[92%] max-w-[940px] sm:w-[86%] lg:w-[68%] lg:-translate-x-[7.5vw] lg:min-h-[76svh]'
          }`}
        >
          {/* OUTER AMBIENT BORDER GLOW (Top Cyan, Right Cyan-to-Orange, Bottom Orange-Blue Glow) */}
          <div
            ref={cardGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[1px] z-0 rounded-[24px]"
            style={{
              boxShadow:
                '0 -12px 34px -6px rgba(56,189,248,0.42), 14px 0 38px -6px rgba(249,115,22,0.44), 0 14px 36px -6px rgba(234,123,36,0.42), 8px -8px 28px -8px rgba(56,189,248,0.34)',
            }}
          />

          {/* FRONT CARD SURFACE + GRADIENT RIM + INNER GLOWS (Clipped independently so Cloud overlaps!) */}
          <div
            ref={surfaceRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[24px] bg-[#040B1A]/95 shadow-[0_32px_90px_rgba(0,0,0,0.92)] backdrop-blur-xl"
          >
            {/* Illuminated Perimeter Border & Luminous Top, Right, Bottom Edge Highlights */}
            <div ref={borderRef} className="absolute inset-0 rounded-[24px]">
              {/* Crisp 1.5px Full Perimeter Rim */}
              <div
                className="h-full w-full rounded-[inherit]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(56,189,248,0.5) 0%, rgba(125,211,252,0.88) 42%, rgba(251,146,60,0.92) 78%, rgba(249,115,22,0.96) 100%)',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMask:
                    'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  padding: '1.5px',
                }}
              />

              {/* Top Border Luminous Specular Light Beam */}
              <div
                className="absolute inset-x-4 top-0 h-[2px] rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(56,189,248,0.12) 0%, rgba(125,211,252,0.95) 42%, rgba(56,189,248,0.98) 76%, rgba(253,186,116,0.8) 100%)',
                  boxShadow: '0 0 14px 2px rgba(56,189,248,0.75)',
                }}
              />

              {/* Right Border Luminous Specular Light Beam */}
              <div
                className="absolute inset-y-4 right-0 w-[2px] rounded-full"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(125,211,252,0.9) 0%, rgba(56,189,248,0.75) 36%, rgba(251,146,60,0.95) 72%, rgba(253,186,116,0.98) 100%)',
                  boxShadow: '0 0 16px 2px rgba(249,115,22,0.78)',
                }}
              />

              {/* Bottom Border Luminous Specular Light Beam */}
              <div
                className="absolute inset-x-4 bottom-0 h-[2px] rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0.72) 38%, rgba(249,115,22,0.96) 76%, rgba(253,186,116,0.98) 100%)',
                  boxShadow: '0 0 16px 2px rgba(234,123,36,0.78)',
                }}
              />
            </div>

            {/* Inner Ambient Corner Blooms */}
            <div
              className="absolute -bottom-24 -right-16 h-[360px] w-[420px] rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(234,123,36,0.5) 0%, rgba(234,88,12,0.16) 46%, transparent 72%)',
              }}
            />
            <div
              className="absolute -left-20 -top-20 h-[300px] w-[300px] rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.42) 0%, transparent 72%)',
              }}
            />
          </div>

          {/* FOREGROUND INTERACTIVE CONTENT LAYER (overflow-visible!) */}
          <div
            ref={innerContentRef}
            className={`relative z-20 mx-auto flex h-full w-full max-w-[1260px] flex-col justify-between overflow-visible ${
              enableScrollAnim ? 'px-10 py-7' : 'px-6 py-6 sm:px-9 sm:py-7 lg:px-10 lg:py-8'
            }`}
          >
            {/* TOP NAVIGATION BAR */}
            <header
              id="site-header"
              className="relative z-40 flex items-center justify-between gap-6 pb-3 lg:pb-4"
            >
              {/* Zone 1: ApexGrid Brand Mark */}
              <BrandLogo />

              {/* Zone 2: Desktop Navigation Links */}
              <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
                <a
                  href="#home"
                  className="text-[13.5px] font-medium text-white transition-colors hover:text-[#F58220] whitespace-nowrap shrink-0"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="text-[13.5px] font-medium text-slate-300 transition-colors hover:text-[#F58220] whitespace-nowrap shrink-0"
                >
                  About Us
                </a>

                {/* Services Dropdown */}
                <div
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDropdownOpen((prev) => !prev);
                    }}
                    className="flex items-center gap-1 py-1.5 text-[13.5px] font-medium text-slate-300 transition-colors hover:text-[#F58220] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F58220] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Services</span>
                    <svg
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-[#F58220]' : ''
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <div
                    role="menu"
                    className={`absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 rounded-xl border border-white/15 bg-[#081124]/98 p-2 shadow-2xl shadow-black/80 backdrop-blur-xl transition-all duration-200 ${
                      dropdownOpen
                        ? 'visible translate-y-0 opacity-100'
                        : 'invisible translate-y-2 opacity-0 pointer-events-none'
                    }`}
                  >
                    <a
                      href="#service-staffing"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-cobalt-600/20 text-sky-400">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#F58220]">Staffing</p>
                        <p className="text-xs text-slate-400">Specialized technical talent &amp; delivery teams</p>
                      </div>
                    </a>

                    <a
                      href="#service-mobility"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-teal-500/15 text-teal-400">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="5" y="2" width="14" height="20" rx="2" />
                          <path d="M12 18h.01" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#F58220]">Mobility</p>
                        <p className="text-xs text-slate-400">Secure enterprise mobile &amp; field platforms</p>
                      </div>
                    </a>

                    <a
                      href="#service-hrms"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className="group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-slate-200">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="3" y="4" width="18" height="16" rx="2" />
                          <path d="M7 8h10M7 12h6M7 16h4" />
                        </svg>
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#F58220]">HRMS</p>
                        <p className="text-xs text-slate-400">Unified workforce &amp; payroll intelligence</p>
                      </div>
                    </a>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="text-[13.5px] font-medium text-slate-300 transition-colors hover:text-[#F58220] whitespace-nowrap shrink-0"
                >
                  Contact
                </a>
              </nav>

              {/* Zone 3: Desktop Primary Action + Mobile Menu Trigger */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('General Advisory')}
                  className="group hidden items-center gap-2 rounded-full border border-[#EA7B24]/90 bg-[#080F1E]/75 px-5 py-2 text-[13px] font-semibold text-white shadow-[0_0_18px_rgba(234,123,36,0.22)] transition-all duration-200 hover:bg-[#EA7B24] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA7B24] sm:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Get Started</span>
                  <svg
                    className="h-3.5 w-3.5 text-[#F58220] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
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

                {/* Mobile Menu Button */}
                <button
                  type="button"
                  aria-label="Toggle navigation menu"
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden cursor-pointer"
                >
                  {!mobileMenuOpen ? (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  )}
                </button>
              </div>
            </header>

            {/* Mobile Navigation Panel */}
            {mobileMenuOpen && (
              <div className="relative z-40 mb-5 rounded-2xl border border-white/15 bg-[#081124] px-5 pb-5 pt-4 md:hidden">
                <div className="flex flex-col space-y-1">
                  <a
                    href="#home"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-white/5"
                  >
                    Home
                  </a>
                  <a
                    href="#about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
                  >
                    About Us
                  </a>
                  <div className="rounded-lg bg-white/5 px-3 py-2.5">
                    <p className="mb-2 font-mono text-[11px] font-medium tracking-wider text-slate-400">
                      Services
                    </p>
                    <div className="flex flex-col space-y-1.5 pl-2">
                      <a
                        href="#service-staffing"
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-medium text-slate-200 hover:text-[#F58220]"
                      >
                        Staffing
                      </a>
                      <a
                        href="#service-mobility"
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-medium text-slate-200 hover:text-[#F58220]"
                      >
                        Mobility
                      </a>
                      <a
                        href="#service-hrms"
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm font-medium text-slate-200 hover:text-[#F58220]"
                      >
                        HRMS
                      </a>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
                  >
                    Contact
                  </a>
                </div>
                <div className="mt-4 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenInquiry('General Advisory');
                    }}
                    className="flex w-full items-center justify-center rounded-full border border-[#EA7B24] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#EA7B24] cursor-pointer"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            )}

            {/* HERO SPLIT CONTENT (Vertically Centered Inside Expanding Card) */}
            <div className="relative z-20 flex flex-1 items-center overflow-visible">
              <div className="grid w-full items-center gap-6 overflow-visible lg:grid-cols-12 lg:gap-2">
                {/* Left Column: Enlarged Independent Floating Cloud Infrastructure Overlapping Left & Bottom Edges */}
                <div className="relative z-20 order-2 overflow-visible lg:order-1 lg:col-span-6">
                  <div
                    ref={cloudRef}
                    className={`relative overflow-visible will-change-transform ${
                      enableScrollAnim
                        ? ''
                        : 'lg:-translate-x-[22%] lg:translate-y-[24%] lg:scale-[1.35]'
                    }`}
                  >
                    <HeroCloudVisual />
                  </div>
                </div>

                {/* Right Column: Crisp Headline, Description & Action Buttons */}
                <div
                  ref={textRef}
                  className="relative z-30 order-1 will-change-transform lg:order-2 lg:col-span-6 lg:pl-0"
                >
                  <h1 className="font-display text-[clamp(1.85rem,3vw,2.85rem)] font-bold leading-[1.08] tracking-tight text-white">
                    <span className="block sm:whitespace-nowrap">Driving Digital</span>
                    <span className="block sm:whitespace-nowrap">Transformation with</span>
                    <span className="block sm:whitespace-nowrap text-[#F58220]">Advanced IT &amp; Cloud</span>
                    <span className="block sm:whitespace-nowrap text-[#F58220]">Services</span>
                  </h1>

                  <p className="mt-4 font-display text-[14.5px] font-medium tracking-tight text-slate-200 sm:text-[17px]">
                    Empowering Innovation Across{' '}
                    <span className="font-semibold text-[#F58220]">Commercial Sectors</span>
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href="#services"
                      className="group inline-flex items-center gap-2 rounded-full border border-[#EA7B24]/90 bg-[#080F1E]/85 px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_0_22px_rgba(234,123,36,0.22)] transition-all duration-200 hover:bg-[#EA7B24] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA7B24] whitespace-nowrap shrink-0"
                    >
                      <span>Explore Now</span>
                      <svg
                        className="h-3.5 w-3.5 text-[#F58220] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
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

                    <button
                      type="button"
                      onClick={() => onOpenInquiry('General Advisory')}
                      className="inline-flex items-center justify-center rounded-full border border-white/12 bg-[#1D2534]/90 px-7 py-2.5 text-[13.5px] font-semibold text-slate-100 transition-colors hover:border-white/25 hover:bg-[#273247] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Get Started</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
