import {
  Book,
  ChartPie,
  CircleQuestionMark,
  GalleryHorizontal,
  GraduationCap,
  House,
  ListChecks,
  PlayingCardsFan,
  SquareMousePointer,
} from "lucide-react";

import { SidebarGroup } from "./SidebarGroup";
import { SidebarItem } from "./SidebarItem";
import { SidebarSingleItem } from "./SidebarSingleItem";

export function SidebarNavigation({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="flex flex-col gap-2  min-h-0 overflow-y-auto">
      <nav>
        <div className="flex flex-col gap-2 ">
          <SidebarSingleItem
            icon={House}
            label="Главная"
            isOpen={isOpen}
            to="/"
          />

          <SidebarGroup label="Обучение" icon={Book} isOpen={isOpen}>
            <SidebarItem
              icon={GraduationCap}
              label="Собеседование"
              isOpen={isOpen}
              to="/interview"
            />
            <SidebarItem
              icon={SquareMousePointer}
              label="Задачи"
              isOpen={isOpen}
              to="/tasks"
            />
          </SidebarGroup>
          <SidebarGroup label="База Знаний" icon={ListChecks} isOpen={isOpen}>
            <SidebarItem
              icon={GalleryHorizontal}
              label="Ресурсы"
              isOpen={isOpen}
              to="/resources"
            />

            <SidebarItem
              icon={CircleQuestionMark}
              label="Вопросы"
              isOpen={isOpen}
              to="/questions"
            />
            <SidebarItem
              icon={PlayingCardsFan}
              label="Коллекции"
              isOpen={isOpen}
              to="/collections"
            />
          </SidebarGroup>

          <SidebarSingleItem
            icon={ChartPie}
            label="Аналитика"
            isOpen={isOpen}
            to="/analytics"
          />
        </div>
      </nav>
    </div>
  );
}
