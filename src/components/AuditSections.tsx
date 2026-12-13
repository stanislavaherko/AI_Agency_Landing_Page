import { Compass, Layers, Map } from 'lucide-react';

const cards = [
  {
    icon: Compass,
    title: 'Review your current workflows',
    body: 'Identify repetitive, manual, or disconnected processes.',
  },
  {
    icon: Layers,
    title: 'Find practical opportunities',
    body: 'Discover where automation could improve efficiency and consistency.',
  },
  {
    icon: Map,
    title: 'Receive a clear recommendation',
    body: 'Understand what to automate first, what to leave alone, and why.',
  },
];

const checklist = [
  'Repetitive admin work',
  'Manual data entry',
  'Delayed follow-ups',
  'Scattered information',
  'Repetitive customer or internal requests',
  'Tools that do not work well together',
];

export default function AuditSections() {
  return (
    <>
      {/* Free Automation Audit */}
      <section id="the-audit" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-brass-400">
              The Audit
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-warm-white sm:text-4xl">
              Start with a Free Automation Audit
            </h2>
            <p className="mt-5 leading-relaxed text-warm-gray">
              The audit is a focused review of how your business works today.
              We look at your current workflows and identify practical
              opportunities for AI, integrations, and automation — grounded in
              how your team actually operates.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {cards.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-2xl border border-ink-600 bg-ink-900 p-7 transition-colors duration-200 hover:border-ink-500"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-500 bg-ink-800">
                  <Icon size={20} className="text-brass-400" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-warm-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-warm-gray">
                  {body}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-10 max-w-2xl border-l-2 border-brass-500/60 pl-5 text-sm leading-relaxed text-warm-gray">
            The audit provides clarity — without pressure or a sales pitch. You
            leave with a clear picture of your options, whether or not you
            choose to move forward.
          </p>
        </div>
      </section>

      {/* What the audit is for */}
      <section className="border-t border-ink-700 bg-ink-900/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-medium leading-tight text-warm-white sm:text-4xl">
                Clarity before implementation
              </h2>
              <p className="mt-5 leading-relaxed text-warm-gray">
                The audit is for business owners and teams who know work could
                be more efficient but are unsure where automation would have
                the greatest impact.
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-ink-600 bg-ink-800 px-5 py-4"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-5 w-5 flex-none items-center justify-center rounded-full border border-brass-500/50 bg-brass-500/10"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brass-400" />
                  </span>
                  <span className="text-sm text-warm-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
