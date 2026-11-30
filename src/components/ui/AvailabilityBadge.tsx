import type { ReactNode } from "react";

type AvailabilityBadgeProps = {
  children: ReactNode;
};

export function AvailabilityBadge({ children }: AvailabilityBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-pill border border-line-2 px-4 py-2 text-label text-muted">
      <span
        aria-hidden="true"
        className="pulse-dot size-2 rounded-pill bg-accent"
      />
      {children}
    </span>
  );
}
