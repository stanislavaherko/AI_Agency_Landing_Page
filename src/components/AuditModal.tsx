import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

type AuditModalProps = {
  open: boolean;
  onClose: () => void;
};

const initialForm = {
  name: '',
  email: '',
  company: '',
  website: '',
  improve: '',
};

const inputClasses =
  'w-full rounded-lg border border-ink-500 bg-ink-900 px-4 py-3 text-sm text-warm-white placeholder:text-warm-dim transition-colors focus:border-brass-400';

export default function AuditModal({ open, onClose }: AuditModalProps) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setErrors({});
      setForm(initialForm);
      dialogRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  const setField = (field: keyof typeof initialForm, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email))
      next.email = 'Please enter a valid work email.';
    if (!form.company.trim()) next.company = 'Please enter your company.';
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 px-4 pb-0 backdrop-blur-sm sm:items-center sm:pb-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        tabIndex={-1}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-ink-600 bg-ink-900 p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="audit-modal-title"
              className="font-display text-2xl font-medium text-warm-white"
            >
              Request your Free Automation Audit
            </h2>
            <p className="mt-2 text-sm text-warm-gray">
              A short set of details so we can review your situation before we
              speak.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="rounded-full p-2 text-warm-gray transition-colors hover:bg-ink-700 hover:text-warm-white"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-xl border border-ink-600 bg-ink-800 p-6 text-center">
            <p className="font-medium text-warm-white">
              Thanks — your request has been received.
            </p>
            <p className="mt-2 text-sm text-warm-gray">
              We&rsquo;ll review the information provided and follow up with
              the next step.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full border border-ink-500 px-6 py-2.5 text-sm font-medium text-warm-white transition-colors hover:border-brass-400 hover:text-brass-300"
            >
              Close
            </button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-warm-white"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                className={inputClasses}
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-warm-white"
              >
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={inputClasses}
                placeholder="jane@company.com"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="company"
                className="mb-1.5 block text-sm font-medium text-warm-white"
              >
                Company
              </label>
              <input
                id="company"
                type="text"
                autoComplete="organization"
                className={inputClasses}
                placeholder="Company name"
                value={form.company}
                onChange={(e) => setField('company', e.target.value)}
              />
              {errors.company && (
                <p className="mt-1.5 text-xs text-red-400">{errors.company}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="website"
                className="mb-1.5 block text-sm font-medium text-warm-white"
              >
                Website or LinkedIn URL{' '}
                <span className="font-normal text-warm-dim">
                  (optional)
                </span>
              </label>
              <input
                id="website"
                type="url"
                className={inputClasses}
                placeholder="https://company.com"
                value={form.website}
                onChange={(e) => setField('website', e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="improve"
                className="mb-1.5 block text-sm font-medium text-warm-white"
              >
                What would you like to improve?{' '}
                <span className="font-normal text-warm-dim">(optional)</span>
              </label>
              <textarea
                id="improve"
                rows={4}
                className={`${inputClasses} resize-none`}
                placeholder="Describe a process or area of the business that feels slower than it should."
                value={form.improve}
                onChange={(e) => setField('improve', e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-brass-500 px-6 py-3.5 text-sm font-medium text-ink-950 transition-colors duration-200 hover:bg-brass-400"
            >
              Request My Free Automation Audit
            </button>

            <p className="text-center text-xs text-warm-dim">
              No sales pitch. If automation is not a good fit, we will say so.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
