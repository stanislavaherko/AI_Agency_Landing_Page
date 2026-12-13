type CTAButtonProps = {
  onClick: () => void;
  className?: string;
};

export default function CTAButton({ onClick, className = '' }: CTAButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full bg-brass-500 px-6 py-3 text-sm font-medium text-ink-950 transition-colors duration-200 hover:bg-brass-400 sm:px-7 sm:py-3.5 sm:text-base ${className}`}
    >
      Book Your Free Automation Audit
    </button>
  );
}
