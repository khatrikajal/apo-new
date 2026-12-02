import { ServiceCategory } from '../data/landingData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenInquiry: (category?: ServiceCategory) => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenInquiry, onOpenPrivacy }: FooterProps) {
  return (
    <footer id="contact" className="border-t border-white/10 bg-ink-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Company Logo, Address, Phone, Email */}
          <div className="lg:col-span-4">
            <BrandLogo />

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Enterprise staffing, mobility engineering, and unified HRMS platforms built for
              mission-critical organizations.
            </p>

            <address className="mt-6 space-y-2.5 text-sm not-italic text-slate-300">
              <p className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  1200 Enterprise Way, Suite 400
                  <br />
                  Reston, VA 20190
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <svg
                  className="h-4 w-4 shrink-0 text-cobalt-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+15550194800" className="transition-colors hover:text-white">
                  +1 (555) 019-4800
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <svg
                  className="h-4 w-4 shrink-0 text-cobalt-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <a href="mailto:contact@apexgridtech.com" className="transition-colors hover:text-white">
                  contact@apexgridtech.com
                </a>
              </p>
            </address>
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-white">Useful Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href="#home" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#highlights" className="text-slate-400 transition-colors hover:text-white">
                  Highlights
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('General Advisory')}
                  className="text-slate-400 transition-colors hover:text-white cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href="#service-staffing" className="text-slate-400 transition-colors hover:text-white">
                  Staffing
                </a>
              </li>
              <li>
                <a href="#service-mobility" className="text-slate-400 transition-colors hover:text-white">
                  Mobility
                </a>
              </li>
              <li>
                <a href="#service-hrms" className="text-slate-400 transition-colors hover:text-white">
                  HRMS
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social Media & Connect */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-white">Connect</h3>
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Follow our engineering updates, workforce insights, and public-sector announcements.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenInquiry('General Advisory')}
                aria-label="Connect via LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cobalt-500 hover:bg-cobalt-600 hover:text-white cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('General Advisory')}
                aria-label="Connect via X"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cobalt-500 hover:bg-cobalt-600 hover:text-white cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('General Advisory')}
                aria-label="Connect via GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cobalt-500 hover:bg-cobalt-600 hover:text-white cursor-pointer"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </button>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenInquiry('General Advisory')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#EA7B24]/70 bg-transparent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#EA7B24] cursor-pointer whitespace-nowrap"
              >
                <span>Schedule Discovery Call</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 ApexGrid Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
