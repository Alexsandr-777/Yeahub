import { NavLink } from "react-router";

import { Tooltip } from "@/shared/ui";

import {
  getSidebarVisibilityClass,
  SIDEBAR_ICON_CLASS,
  SIDEBAR_TEXT_CLASS,
} from "../../../lib/sidebarStyle";
import type { SidebarItemProps } from "../../../model/type/type";

export function SidebarSingleItem({
  icon: Icon,
  label,
  isOpen,
  to,
}: SidebarItemProps) {
  return (
    <Tooltip label={label} disable={isOpen}>
      <NavLink
        to={to}
        className={`py-2.5 px-3  rounded-xl overflow-hidden
        [&.active]:bg-purple
        [&.active]:hover:bg-purple
        `}
      >
        <div className="flex items-center gap-2">
          <Icon className={SIDEBAR_ICON_CLASS} />

          <span
            className={`${SIDEBAR_TEXT_CLASS} ${getSidebarVisibilityClass(isOpen)}`}
          >
            {label}
          </span>
        </div>
      </NavLink>
    </Tooltip>
  );
}
