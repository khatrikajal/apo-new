import { FormEvent, useEffect, useState } from 'react';
import { ServiceCategory } from '../data/landingData';

interface InquiryModalProps {
  isOpen: boolean;
  initialCategory: ServiceCategory;
  onClose: () => void;
}

const CATEGORIES: ServiceCategory[] = ['Staffing', 'Mobility', 'HRMS', 'General Advisory'];

export function InquiryModal({ isOpen, initialCategory, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<ServiceCategory>(initialCategory);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
    setError('');
    setSubmitted(false);
  }, [initialCategory, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please provide a brief project or staffing summary (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setError('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="font-mono text-xs font-medium text-cobalt-600">Solutions Desk</p>
            <h2 id="inquiry-modal-title" className="mt-1 font-display text-2xl font-bold text-ink-900">
              {submitted ? 'Inquiry Received' : 'Request Architecture or Talent Brief'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink-900 cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-tealaccent-500/30 bg-tealaccent-500/10 p-4 text-sm text-ink-900">
              <p className="font-semibold text-tealaccent-600">Confirmed — {category} Practice</p>
              <p className="mt-1.5 leading-relaxed text-slate-700">
                Thank you, {name}. Your brief has been routed to our {category} solutions director. A
                specialist will reach out to <span className="font-medium">{email}</span> within one
                business day.
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-800 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold text-ink-900">Practice Area</label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                      category === item
                        ? 'border-cobalt-600 bg-cobalt-50 text-cobalt-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-ink-900'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inq-name" className="block text-xs font-semibold text-ink-900">
                  Full Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Vance"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label htmlFor="inq-email" className="block text-xs font-semibold text-ink-900">
                  Work Email
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="j.vance@enterprise.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="inq-org" className="block text-xs font-semibold text-ink-900">
                Organization / Agency
              </label>
              <input
                id="inq-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Organization name (optional)"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="inq-message" className="block text-xs font-semibold text-ink-900">
                Scope &amp; Timeline
              </label>
              <textarea
                id="inq-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your staffing requirements, mobility roadmap, or HRMS integration goals..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-slate-400 focus:border-cobalt-600 focus:outline-none"
                required
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#EA7B24] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d66c18] cursor-pointer whitespace-nowrap"
              >
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
