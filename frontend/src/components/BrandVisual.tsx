import Image from "next/image";
import type { LucideIcon } from "lucide-react";

/**
 * CMS-ready visual slot: pass `src` once a real PAMIDOR photograph is available
 * in the Admin Panel. Until then it renders an abstract brand illustration —
 * never a random stock photo presented as the company's own farm/product.
 */
interface BrandVisualProps {
  src?: string | null;
  alt: string;
  icon: LucideIcon;
  tone?: "green" | "tomato";
  className?: string;
  priority?: boolean;
}

export function BrandVisual({ src, alt, icon: Icon, tone = "green", className = "", priority = false }: BrandVisualProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const toneClasses =
    tone === "tomato"
      ? "from-tomato-dark via-tomato to-primary-dark"
      : "from-primary-dark via-primary to-primary-fresh";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${toneClasses} ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 60% 70%, white 1px, transparent 1px)",
          backgroundSize: "28px 28px, 36px 36px",
        }}
      />
      <Icon aria-hidden="true" className="relative h-14 w-14 text-white/90" strokeWidth={1.5} />
    </div>
  );
}
