import { ChevronDown } from 'lucide-react';
import { useId, type ReactNode } from 'react';

interface SectionAccordionProps {
  title: string;
  subtitle?: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function SectionAccordion({
  title,
  subtitle,
  open,
  onToggle,
  children,
}: SectionAccordionProps) {
  const panelId = useId();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-divider bg-paper shadow-xs"
    >
      <h2 id={headingId} className="text-base font-semibold text-aubergine">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-left transition hover:bg-warm-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine"
        >
          <div>
            <span className="block text-base font-semibold text-aubergine">{title}</span>
            {subtitle ? (
              <span className="mt-0.5 block text-xs font-normal text-muted-ink">{subtitle}</span>
            ) : null}
          </div>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-muted-ink transition-transform ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </h2>

      {open ? (
        <div id={panelId} className="border-t border-divider px-5 py-4">
          {children}
        </div>
      ) : null}
    </section>
  );
}
