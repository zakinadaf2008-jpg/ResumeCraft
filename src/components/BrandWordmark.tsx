interface BrandWordmarkProps {
  tone?: 'light' | 'dark';
}

export function BrandWordmark({ tone = 'dark' }: BrandWordmarkProps) {
  return (
    <span
      className={`font-display inline-flex items-center gap-2 text-2xl font-bold tracking-tight ${
        tone === 'light' ? 'text-warm-white' : 'text-aubergine'
      }`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-3 w-3 rounded-sm bg-coral"
      />
      <span>ResumeCraft</span>
    </span>
  );
}
