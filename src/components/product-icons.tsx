import type { ReactElement } from "react";
import type { Product } from "@/lib/products";

type IconProps = { className?: string };

function NotebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <rect x="10" y="6" width="28" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <line x1="10" y1="12" x2="38" y2="12" stroke="currentColor" strokeWidth="1.5" />
      <line x1="16" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="16" y1="26" x2="32" y2="26" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="16" y1="32" x2="26" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function AnvilIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <path
        d="M8 30h10l4-6h14l4 6h0v3H8z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="20" y="33" width="8" height="9" stroke="currentColor" strokeWidth="1.5" />
      <line x1="14" y1="42" x2="34" y2="42" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function TimerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <circle cx="24" cy="26" r="14" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="26" x2="24" y2="17" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="26" x2="30" y2="29" stroke="currentColor" strokeWidth="1.5" />
      <line x1="19" y1="6" x2="29" y2="6" stroke="currentColor" strokeWidth="1.5" />
      <line x1="24" y1="6" x2="24" y2="11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function RollIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <ellipse cx="14" cy="24" rx="6" ry="14" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M14 10c10 0 24 4 24 14s-14 14-24 14"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line x1="20" y1="14" x2="20" y2="34" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="26" y1="16" x2="26" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function PenIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <path d="M14 34 L30 10 L36 14 L20 38 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14 34 L10 40 L17 37 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="26" y1="15" x2="32" y2="19" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

function LogIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <rect x="9" y="8" width="30" height="32" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="9" y1="15" x2="39" y2="15" stroke="currentColor" strokeWidth="1.5" />
      <line x1="15" y1="22" x2="33" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="15" y1="27" x2="33" y2="27" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <line x1="15" y1="32" x2="24" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}

const ICONS: Record<Product["icon"], (props: IconProps) => ReactElement> = {
  notebook: NotebookIcon,
  anvil: AnvilIcon,
  timer: TimerIcon,
  roll: RollIcon,
  pen: PenIcon,
  log: LogIcon,
};

export function ProductIcon({
  icon,
  className = "w-10 h-10",
}: {
  icon: Product["icon"];
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} />;
}
