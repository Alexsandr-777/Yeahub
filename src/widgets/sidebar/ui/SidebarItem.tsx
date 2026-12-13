import {
  getSidebarVisibilityClass,
  SIDEBAR_ICON_CLASS,
  SIDEBAR_TEXT_CLASS,
} from "../lib/sidebarStyle";
import type { SidebarItemProps } from "@/widgets/sidebar/model/type";
import { NavLink } from "react-router";
// import { getSidebarBackgroundClass } from "../lib/sidebarStyle";
import { Tooltip } from "@/shared/ui/tooltip/Tooltip";

export function SidebarItem({
  icon: Icon,
  label,
  isOpen,
  to,
}: SidebarItemProps) {
  return (
    <Tooltip label={label} disable={isOpen}>
      <NavLink
        to={to}
        className={
          `w-full ${isOpen ? "pr-6 pl-4" : "px-0"} py-3
          transition-[padding] duration-350 rounded-xl
          [&.active]:bg-purple
          [&.active]:hover:bg-purple`
        }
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
     </Tooltip>
  );
}
