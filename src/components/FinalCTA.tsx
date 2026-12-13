import CTAButton from './CTAButton';

type FinalCTAProps = {
  onCTA: () => void;
};

export default function FinalCTA({ onCTA }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden border-t border-ink-700 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_100%,rgba(198,154,78,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h2 className="font-display text-3xl font-medium leading-tight text-warm-white sm:text-4xl">
          Find out where automation could help
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-warm-gray sm:text-lg">
          Request your Free Automation Audit and get a clear recommendation
          for your business.
        </p>
        <div className="mt-10">
          <CTAButton onClick={onCTA} />
        </div>
      </div>
    </section>
  );
}
