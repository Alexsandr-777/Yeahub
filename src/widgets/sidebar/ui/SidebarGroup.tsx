import type { SidebarGroupProps } from "@/widgets/sidebar/model/type";
import { ChevronDown } from "lucide-react";
import { getSidebarVisiibilityClass } from "@/widgets/sidebar/lib/getSidebarVisiibilityClass";
import { useState } from "react";
import { getSideBarIconClass } from "@/widgets/sidebar/lib/getSideBarIconClass";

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
      <button
        onClick={handleToggleGroup}
        className="flex items-center justify-between gap-[50px] cursor-pointer "
      >
        <div className="flex items-center gap-2">
          <Icon className={`${getSideBarIconClass}`} />

          <span
            className={`leading-[1.2] text-secondary text-sm stroke-[1.5] whitespace-nowrap
            ${getSidebarVisiibilityClass(isOpen)} `}
          >
            {label}
          </span>
        </div>

        <ChevronDown
          className={`w-6 h-auto text-secondary stroke-[1.5] 
            ${getSidebarVisiibilityClass(isOpen)}`}
        />
      </button>
      <div
        className={`flex flex-col gap-2 ${getSidebarVisiibilityClass(isOpenGroup)}`}
      >
        {children}
      </div>
    </div>
  );
}
