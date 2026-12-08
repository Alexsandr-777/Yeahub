import logo from "@/shared/assets/icon/logo.svg";
import logoYeaHub from "@/shared/assets/icon/logoYeahub.svg";
import { Book, BookOpen, ListChecks, House } from "lucide-react";
import { Link } from "react-router";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { SidebarGroup } from "./SidebarGroup";
import { useState } from "react";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const hundleToglleSidebar = () => setIsOpen((prev) => !prev);
  return (
    <aside className="sticky top-0 h-screen self-start shrink-0 bg-white z-60">
      <div className=" mx-auto flex flex-col px-4 ">
        <div
          className="flex items-center py-[18px] justify-between border-b border-border mb-10
        -mx-4 px-4 relative "
        >
          <div className="flex gap-2 items-center">
            <img src={logo} alt="Yeahub-Icon" className="w-7.5 h-7.5" />
            {isOpen && (
              <img
                src={logoYeaHub}
                alt="logoYeaHub"
                className="w-[99px] h-7.5"
              />
            )}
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
        <div className="flex flex-col gap-2 ">
          <Link
            to="/"
            className={` py-2.5 px-3  rounded-xl bg-background-secondary ${isOpen && "flex items-center justify-between gap-[50px]"}`}
          >
            <div className="flex items-center gap-2">
              <House className="size-5.5 stroke-[1.5] text-secondary" />
              {isOpen && (
                <span className="leading-ui text-secondary text-sm stroke-[1.5]">
                  Главная
                </span>
              )}
            </div>
          </Link>
          <SidebarGroup label="Обучение" icon={Book} children isOpen={isOpen} />
          <SidebarGroup label="Блог" icon={BookOpen} children isOpen={isOpen} />
          <SidebarGroup
            label="База Знаний"
            icon={ListChecks}
            children
            isOpen={isOpen}
          />
        </div>
      </div>
    </aside>
  );
}
