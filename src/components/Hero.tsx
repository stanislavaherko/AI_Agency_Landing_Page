import { ArrowRight, Bot, Gauge, Workflow, Zap } from 'lucide-react';
import CTAButton from './CTAButton';

type HeroProps = {
  onCTA: () => void;
};

const flow = [
  { icon: Workflow, label: 'Manual work' },
  { icon: Gauge, label: 'Bottleneck' },
  { icon: Bot, label: 'Automated workflow' },
  { icon: Zap, label: 'More capacity' },
];

export default function Hero({ onCTA }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(198,154,78,0.12),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-medium leading-tight tracking-tight text-warm-white sm:text-5xl lg:text-6xl">
            Find the right automation opportunities in your business.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-warm-gray sm:text-lg">
            We review how your team works, identify repetitive processes, and
            show you where AI automation could save time, reduce friction, and
            improve consistency.
          </p>
          <div className="mt-10">
            <CTAButton onClick={onCTA} />
          </div>
        </div>

        <div
          aria-label="From manual work to more capacity"
          className="mx-auto mt-16 max-w-4xl sm:mt-20"
        >
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-ink-600 bg-ink-900/70 p-6 sm:flex-row sm:justify-between sm:gap-2 sm:p-8">
            {flow.map(({ icon: Icon, label }, i) => (
              <div key={label} className="flex items-center sm:flex-1">
                <div className="flex flex-1 flex-col items-center gap-2.5 text-center sm:flex-none">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-500 bg-ink-800">
                    <Icon
                      size={20}
                      className="text-brass-400"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-xs text-warm-gray sm:text-sm">
                    {label}
                  </span>
                </div>
                {i < flow.length - 1 && (
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="hidden flex-none text-warm-dim sm:rotate-0 rotate-90 sm:mx-1 lg:mx-2"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
