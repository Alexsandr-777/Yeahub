import { getSideBarIconClass } from "@/widgets/sidebar/lib/getSideBarIconClass";
import { getSidebarVisiibilityClass } from "@/widgets/sidebar/lib/getSidebarVisiibilityClass";
import type { SidebarItemProps } from "@/widgets/sidebar/model/type";

export function SidebarItem({ icon: Icon, label, isOpen }: SidebarItemProps) {
  return (
    <div
      className={`w-full bg-white ${isOpen ? "pr-6 pl-4" : "px-0"}py-3
      transition-[padding] duration-350  hover:bg-secondary `}
    >
      <div className="flex gap-2 overflow-hidden ">
        <Icon className={`${getSideBarIconClass()}`} />
        <span
          className={`leading-[1.2] text-secondary text-sm stroke-[1.5] whitespace-nowrap
            ${getSidebarVisiibilityClass(isOpen)}`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
