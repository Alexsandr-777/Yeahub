import logo from "@/shared/assets/icon/logo.svg";
import logoYeaHub from "@/shared/assets/icon/logoYeahub.svg";
import {
  PanelLeftClose,
  PanelLeftOpen,
  MessageCircleText,
  SquareArrowLeftExit,
} from "lucide-react";
import { SidebarNavigation } from "@/widgets/sidebar/ui/SidebarNavigation";
import { useState } from "react";
import {
  getSidebarVisibilityClass,
  SIDEBAR_BUTTON_TEXT,
} from "../lib/sidebarStyle";
import { Button } from "@/shared/ui/button/Button";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const hundleToglleSidebar = () => setIsOpen((prev) => !prev);
  return (
    <aside
      className={`sticky top-0 h-screen self-start shrink-0 bg-white z-60 transition-[width]
         duration-350 ${isOpen ? "w-64" : "w-20"} `}
    >
      <div className=" mx-auto flex flex-col px-4 h-full ">
        <div
          className="flex items-center py-[18px] justify-between border-b border-border mb-10
        -mx-4 px-4 relative "
        >
          <div className="flex gap-2 items-center">
            <img src={logo} alt="Yeahub-Icon" className="w-7.5 h-7.5" />

            <img
              src={logoYeaHub}
              alt="logoYeaHub"
              className={`w-[99px] h-7.5 ${getSidebarVisibilityClass(isOpen)}`}
            />
          </div>
          <button
            onClick={hundleToglleSidebar}
            className=" w-5.5 h-5.5 rounded-full cursor-pointer absolute right-0 top-1/2 
            translate-x-1/2 -translate-y-1/2 z-50 bg-white "
          >
            {isOpen ? (
              <PanelLeftClose className="size-5 stroke-[1.5] text-muted " />
            ) : (
              <PanelLeftOpen className="size-5 stroke-[1.5] text-muted " />
            )}
          </button>
        </div>
        <SidebarNavigation isOpen={isOpen} />

        <div className={`shrink-0 flex flex-col gap-2 mt-[50px] `}>
          <Button
            label="Поддержка"
            icon={MessageCircleText}
            variant="primary"
            iconClassName="size-5.5 shrink-0"
            textClassName={`
              ${SIDEBAR_BUTTON_TEXT}
              ${isOpen ? "max-w-40 opacity-100" : "max-w-0 opacity-0"}
              `}
            className={`flex justify-center items-center p-3 transition-[gap] duration-350  
               ${isOpen ? "gap-2" : "gap-0"} rounded-xl`}
          />
          <Button
            label="Выход"
            icon={SquareArrowLeftExit}
            variant="danger"
            iconClassName="size-5.5 shrink-0"
            textClassName={`
              ${SIDEBAR_BUTTON_TEXT}
              ${isOpen ? "max-w-40 opacity-100" : "max-w-0 opacity-0"}
              `}
            className={`flex justify-center items-center p-3 transition-[gap] duration-350  
               ${isOpen ? "gap-2" : "gap-0"} rounded-xl`}
          />
        </div>
      </div>
    </aside>
  );
}
