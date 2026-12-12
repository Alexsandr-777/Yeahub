import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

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