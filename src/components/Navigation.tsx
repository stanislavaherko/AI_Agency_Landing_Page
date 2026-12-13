import { Menu, X } from 'lucide-react';
import { useState } from 'react';

type NavigationProps = {
  onCTA: () => void;
};

const links = [
  { href: '#the-audit', label: 'The Audit' },
  { href: '#what-happens-next', label: 'What Happens Next' },
];

export default function Navigation({ onCTA }: NavigationProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-700 bg-ink-950/85 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-8"
      >
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-warm-white"
        >
          Northstar Automation
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm text-warm-gray transition-colors hover:text-warm-white"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={onCTA}
            className="rounded-full bg-brass-500 px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors duration-200 hover:bg-brass-400"
          >
            Book Your Free Automation Audit
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-full p-2 text-warm-gray transition-colors hover:bg-ink-700 hover:text-warm-white md:hidden"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink-700 bg-ink-950 px-6 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-sm text-warm-gray transition-colors hover:text-warm-white"
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onCTA();
              }}
              className="rounded-full bg-brass-500 px-5 py-3 text-sm font-medium text-ink-950 transition-colors duration-200 hover:bg-brass-400"
            >
              Book Your Free Automation Audit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
