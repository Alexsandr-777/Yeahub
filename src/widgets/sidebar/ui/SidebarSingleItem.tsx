import {
  getSidebarBackgroundClass,
  SIDEBAR_ICON_CLASS,
  SIDEBAR_TEXT_CLASS,
} from "@/widgets/sidebar/lib/sidebarStyle";
import { NavLink } from "react-router";
import { getSidebarVisiibilityClass } from "../lib/getSidebarVisiibilityClass";
import type { SidebarItemProps } from "@/widgets/sidebar/model/type";

export function SidebarSingleItem({
  icon: Icon,
  label,
  isOpen,
  to,
}: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `py-2.5 px-3  rounded-xl overflow-hidden
    ${getSidebarBackgroundClass(isActive)}
    `}
    >
      <div className="flex items-center gap-2">
        <Icon className={SIDEBAR_ICON_CLASS} />

        <span
          className={`${SIDEBAR_TEXT_CLASS} ${getSidebarVisiibilityClass(isOpen)}`}
        >
          {label}
        </span>
      </div>
    </NavLink>
  );
}
