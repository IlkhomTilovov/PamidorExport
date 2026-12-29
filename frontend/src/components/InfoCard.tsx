import type { LucideIcon } from "lucide-react";

export function InfoCard({
  icon: Icon,
  title,
  description,
  items,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  items?: string[];
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
        <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={2} />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{description}</p>

      {items && items.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-border pt-5 text-sm text-ink">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
