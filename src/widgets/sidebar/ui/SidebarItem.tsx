import { getSideBarIconClass } from "@/widgets/sidebar/lib/getSideBarIconClass";
import { getSidebarVisiibilityClass } from "@/widgets/sidebar/lib/getSidebarVisiibilityClass";
import type { SidebarItemProps } from "@/widgets/sidebar/model/type";

export function SidebarItem({
  icon: Icon,
  label,
  isOpenGroup,
}: SidebarItemProps) {
  return (
    <div className="w-full bg-white py-3 pr-6 pl-4 hover:bg-secondary ">
      <div className="flex gap-2 ">
        <Icon className={`${getSideBarIconClass}`} />
        <span
          className={`leading-ui text-main ${getSidebarVisiibilityClass(isOpenGroup)}`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
