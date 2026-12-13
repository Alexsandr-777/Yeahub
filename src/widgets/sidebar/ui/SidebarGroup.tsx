import type { SidebarGroupProps } from "@/widgets/sidebar/model/type";
import { ChevronDown } from "lucide-react";
import { getSidebarVisibilityClass } from "../lib/sidebarStyle";
import { useState } from "react";

import {
  SIDEBAR_ICON_CLASS,
  SIDEBAR_TEXT_CLASS,
} from "@/widgets/sidebar/lib/sidebarStyle";
import { Tooltip } from "@/shared/ui/tooltip/Tooltip";

export function SidebarGroup({
  label,
  icon: Icon,
  children,
  isOpen,
}: SidebarGroupProps) {
  const [isOpenGroup, setIsOpenGroup] = useState(false);
  const handleToggleGroup = () => setIsOpenGroup((prev) => !prev);
  return (
    <div className="flex flex-col py-2.5 px-3  rounded-xl bg-background-secondary overflow-hidden  ">
      <Tooltip label={label} disable={isOpen}>
        <button
          onClick={handleToggleGroup}
          className="flex items-center justify-between  cursor-pointer "
        >
          <div className="flex items-center gap-2">
            <Icon className={SIDEBAR_ICON_CLASS} />

            <span
              className={`${SIDEBAR_TEXT_CLASS}
            ${getSidebarVisibilityClass(isOpen)} `}
            >
              {label}
            </span>
          </div>

          <ChevronDown
            className={`
            ${SIDEBAR_ICON_CLASS}
            ${getSidebarVisibilityClass(isOpen)}`}
          />
        </button>
      </Tooltip>
      <div
        className={`grid transition-[grid-template-rows] duration-350 ease-in-out
          ${isOpenGroup ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div inert={!isOpenGroup} className=" min-h-0 overflow-hidden">
          <div className="flex flex-col gap-2 pt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
