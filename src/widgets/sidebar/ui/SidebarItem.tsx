import {
  getSidebarVisibilityClass,
  SIDEBAR_ICON_CLASS,
  SIDEBAR_TEXT_CLASS,
} from "../lib/sidebarStyle";
import type { SidebarItemProps } from "@/widgets/sidebar/model/type";
import { NavLink } from "react-router";

export function SidebarItem({
  icon: Icon,
  label,
  isOpen,
  to,
}: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      className={`w-full ${isOpen ? "pr-6 pl-4" : "px-0"} py-3
      transition-[padding] duration-350  hover:bg-background rounded-xl`}
    >
      <div className="flex gap-2.5 overflow-hidden items-center  ">
        <Icon className={SIDEBAR_ICON_CLASS} />
        <span
          className={`${SIDEBAR_TEXT_CLASS}
            ${getSidebarVisibilityClass(isOpen)}`}
        >
          {label}
        </span>
      </div>
    </NavLink>
  );
}
