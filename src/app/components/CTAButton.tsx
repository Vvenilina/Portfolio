import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

// Shared call-to-action button style (from Version 1) — modern, elegant, interactive.
// Two variants keep a clear visual hierarchy: primary = filled, ghost = outlined.
export function CTAButton({
  href,
  children,
  variant = "primary",
  showArrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  showArrow?: boolean;
}) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-8 py-4 text-[16px] font-medium transition-all duration-300 hover:-translate-y-0.5";

  const styles =
    variant === "primary"
      ? "bg-[var(--brand-primary)] text-white shadow-[0_10px_40px_-8px_rgba(124,103,217,0.7)] hover:shadow-[0_16px_50px_-8px_rgba(124,103,217,0.9)]"
      : "border border-[var(--brand-border)] bg-white/[0.03] text-[var(--brand-text)] backdrop-blur-sm hover:border-[var(--brand-primary)]/60 hover:bg-[var(--brand-primary)]/10";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
      {showArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </a>
  );
}
