import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "inline-flex min-h-touch items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-colors";

  const variants = {
    primary: "bg-tomato text-white hover:bg-tomato-dark",
    secondary: "border border-border bg-white text-ink hover:border-primary hover:text-primary",
    ghost: "border-2 border-white text-white hover:bg-white/10",
  } as const;

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
