import type { LucideIcon } from "lucide-react";

interface Step {
  label: string;
  description: string;
  icon: LucideIcon;
}

export function ProcessTimeline({ steps }: { steps: Step[] }) {
  return (
    <>
      {/* Desktop: horizontal timeline with a connecting line behind the icons. */}
      <ol className="relative mt-10 hidden md:grid md:grid-cols-6 md:gap-4">
        <div aria-hidden="true" className="absolute left-0 right-0 top-6 h-0.5 bg-border" />
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.label} className="relative flex flex-col items-center text-center">
              <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-secondary">
                {index + 1}
              </p>
              <p className="mt-1 text-sm font-bold text-ink">{step.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{step.description}</p>
            </li>
          );
        })}
      </ol>

      {/* Mobile: vertical timeline with a connecting line between icons. */}
      <ol className="mt-10 flex flex-col gap-0 md:hidden">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;
          return (
            <li key={step.label} className="relative flex gap-4 pb-8 last:pb-0">
              {!isLast && (
                <span aria-hidden="true" className="absolute left-6 top-12 h-full w-0.5 -translate-x-1/2 bg-border" />
              )}
              <div className="z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
              </div>
              <div className="pt-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-secondary">
                  Step {index + 1}
                </p>
                <p className="mt-0.5 text-sm font-bold text-ink">{step.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
