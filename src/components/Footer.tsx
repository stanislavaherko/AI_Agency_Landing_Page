export default function Footer() {
  return (
    <footer className="border-t border-ink-700 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-base font-semibold text-warm-white">
              Northstar Automation
            </p>
            <p className="mt-3 text-sm leading-relaxed text-warm-gray">
              We help businesses identify practical AI automation
              opportunities through focused workflow audits and clear
              recommendations.
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-warm-gray transition-colors hover:text-warm-white"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-warm-gray transition-colors hover:text-warm-white"
            >
              Terms
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs text-warm-dim">
          &copy; {new Date().getFullYear()} Northstar Automation. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
