interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <a
      href="#home"
      aria-label="ApexGrid Technologies Home"
      className={`group inline-flex items-center gap-3 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA7B24] shrink-0 whitespace-nowrap ${className}`}
    >
      {/* Blue Rounded-Square Bento Grid Mark */}
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#1E40AF] shadow-[0_0_18px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]">
        <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2.1" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2.1" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2.1" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2.1" />
        </svg>
      </span>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-tight text-white">
          ApexGrid
        </span>
        <span className="mt-1 font-sans text-[8px] font-semibold tracking-[0.26em] text-slate-300/85">
          TECHNOLOGIES
        </span>
      </span>
    </a>
  );
}
