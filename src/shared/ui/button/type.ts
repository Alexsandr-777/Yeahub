import type { LucideIcon } from "lucide-react";

export type ButtonProps = {
  label: string;
  icon?: LucideIcon;
  variant: "primary" | "danger";
  onClick?: () => void;
  iconClassName?: string;
  textClassName?: string;
  className?: string;
};
