import { SidebarGroup } from "@/widgets/sidebar/ui/SidebarGroup";
import { SidebarItem } from "@/widgets/sidebar/ui/SidebarItem";
import { SidebarSingleItem } from "@/widgets/sidebar/ui/SidebarSingleItem";
import {
  Book,
  // BookOpen,
  ListChecks,
  House,
  ChartPie,
  GraduationCap,
  SquareMousePointer,
  GalleryHorizontal,
  CircleQuestionMark,
  PlayingCardsFan,
  /*TextSearch,
  FolderHeart,
  Pencil,
  Bookmark,*/
} from "lucide-react";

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
          {/* <SidebarGroup label="Блог" icon={BookOpen} isOpen={isOpen}>
            <SidebarItem icon={TextSearch} label="Все статьи" isOpen={isOpen} />
            <SidebarItem
              icon={FolderHeart}
              label="Личный блог"
              isOpen={isOpen}
            />
            <SidebarItem icon={Pencil} label="Написат статью" isOpen={isOpen} />
            <SidebarItem icon={Bookmark} label="Сохраненные" isOpen={isOpen} />
          </SidebarGroup> */}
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
