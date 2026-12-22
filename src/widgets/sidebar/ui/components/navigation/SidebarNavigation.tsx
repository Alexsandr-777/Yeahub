import { sidebarConfigItems } from "@/widgets/sidebar/model/config/sidebarConfig";

import { SidebarGroup } from "../group/SidebarGroup";
import { SidebarItem } from "../item/SidebarItem";
import { SidebarSingleItem } from "../item/SidebarSingleItem";

export function SidebarNavigation({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="flex flex-col gap-2  min-h-0 overflow-y-auto">
      <nav>
        <ol className="flex flex-col gap-2 ">
          {sidebarConfigItems.map((item) => {
            if (item.items) {
              return (
                <SidebarGroup
                  key={item.id}
                  label={item.label}
                  icon={item.icon}
                  isOpen={isOpen}
                >
                  {item.items.map((child) => (
                    <SidebarItem
                      key={child.to}
                      icon={child.icon}
                      label={child.label}
                      isOpen={isOpen}
                      to={child.to}
                    />
                  ))}
                </SidebarGroup>
              );
            } else {
              return (
                <SidebarSingleItem
                  key={item.id}
                  icon={item.icon}
                  label={item.label}
                  isOpen={isOpen}
                  to={item.to}
                />
              );
            }
          })}
        </ol>
      </nav>
    </div>
  );
}
