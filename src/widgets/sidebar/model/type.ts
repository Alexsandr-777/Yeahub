import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface SidebarGroupProps {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
  isOpen: boolean;
}

export interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  isOpen: boolean;
  to: string;
}