import type { SidebarGroupProps } from "@/widgets/sidebar/model/type";
import { ChevronDown } from "lucide-react";

export function SidebarGroup({
  label,
  icon: Icon,
  children,
  isOpen,
}: SidebarGroupProps) {
  return (
    <div className="flex flex-col py-2.5 px-3  rounded-xl bg-background-secondary  ">
      <button className="flex items-center justify-between gap-[50px] cursor-pointer ">
        <div className="flex items-center gap-2">
          <Icon className="size-6 stroke-[1.5] text-secondary text-sm" />
          {isOpen && (
            <span className="leading-[1.2] text-secondary text-sm stroke-[1.5]">
              {label}
            </span>
          )}
        </div>

        {isOpen && (
          <ChevronDown className="w-6 h-auto text-secondary stroke-[1.5]" />
        )}
      </button>
    </div>
  );
}
