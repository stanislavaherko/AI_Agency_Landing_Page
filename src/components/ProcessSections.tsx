import { BookOpen, ClipboardList, MessageSquare, Phone } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    step: '01',
    title: 'Short intro call',
    body: 'Learn how the team works and where friction exists.',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Focused audit',
    body: 'Review relevant workflows and identify realistic opportunities.',
  },
  {
    icon: MessageSquare,
    step: '03',
    title: 'Clear recommendation',
    body: 'Explain what was found, what should be prioritized, and what the possible next steps are.',
  },
];

const options = [
  {
    icon: BookOpen,
    title: 'Do nothing for now',
    body: 'Take the findings and revisit them when the timing is right.',
  },
  {
    icon: ClipboardList,
    title: 'Implement internally',
    body: 'Use the recommendation as a plan your own team executes.',
  },
  {
    icon: MessageSquare,
    title: 'Ask us to help',
    body: 'Work with us to put the recommendation into practice.',
  },
];

export default function ProcessSections() {
  return (
    <>
      {/* What happens next */}
      <section id="what-happens-next" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-brass-400">
              What Happens Next
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-warm-white sm:text-4xl">
              A simple, three-step process
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {steps.map(({ icon: Icon, step, title, body }, i) => (
              <li key={title} className="relative">
                <article className="h-full rounded-2xl border border-ink-600 bg-ink-900 p-7 transition-colors duration-200 hover:border-ink-500">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-500 bg-ink-800">
                      <Icon
                        size={20}
                        className="text-brass-400"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="font-display text-sm text-warm-dim">
                      {step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-warm-white">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-warm-gray">
                    {body}
                  </p>
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 -right-4 hidden -translate-y-1/2 text-warm-dim lg:block"
                    >
                      →
                    </span>
                  )}
                </article>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-2xl border-l-2 border-brass-500/60 pl-5 text-sm leading-relaxed text-warm-gray">
            There is no sales pitch during the audit. You receive an honest
            recommendation based on your situation.
          </p>
        </div>
      </section>

      {/* Recommendation and choice */}
      <section className="border-t border-ink-700 bg-ink-900/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium leading-tight text-warm-white sm:text-4xl">
              You decide what to do next
            </h2>
            <p className="mt-5 leading-relaxed text-warm-gray">
              After the audit, the choice is entirely yours. There are three
              common paths — and no obligation toward any of them.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {options.map(({ icon: Icon, title, body }) => (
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
            If automation is not a good fit for your situation, we will say so.
          </p>
        </div>
      </section>
    </>
  );
}
