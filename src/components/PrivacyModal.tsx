import { useEffect } from 'react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="font-mono text-xs font-medium text-cobalt-600">Governance &amp; Compliance</p>
            <h2 id="privacy-modal-title" className="mt-1 font-display text-2xl font-bold text-ink-900">
              Privacy Policy
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink-900 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            ApexGrid Technologies respects enterprise confidentiality and personal data protection across
            every commercial and public-sector engagement.
          </p>
          <div>
            <h3 className="font-display text-sm font-bold text-ink-900">1. Information We Collect</h3>
            <p className="mt-1">
              Contact inquiries and talent submissions collect only the name, corporate email,
              organization, and scoping notes you provide to evaluate your request.
            </p>
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-ink-900">2. Data Residency &amp; Security</h3>
            <p className="mt-1">
              All enterprise client records are handled under strict role-based access controls,
              encrypted transit protocols, and regional data residency commitments.
            </p>
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-ink-900">3. Inquiries &amp; Requests</h3>
            <p className="mt-1">
              For data access or compliance documentation, contact our compliance desk at{' '}
              <a href="mailto:contact@apexgridtech.com" className="font-medium text-cobalt-600 underline">
                contact@apexgridtech.com
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
