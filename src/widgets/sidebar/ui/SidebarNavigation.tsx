import { Link } from "react-router";
import { SidebarGroup } from "@/widgets/sidebar/ui/SidebarGroup";
import {
  Book,
  BookOpen,
  ListChecks,
  House,
  GraduationCap,
  SquareMousePointer,
  GalleryHorizontal,
  CircleQuestionMark,
  PlayingCardsFan,
  TextSearch,
  FolderHeart,
  Pencil,
  Bookmark,
} from "lucide-react";
import { getSidebarVisiibilityClass } from "@/widgets/sidebar/lib/getSidebarVisiibilityClass";
import { SidebarItem } from "@/widgets/sidebar/ui/SidebarItem";
import { getSideBarIconClass } from "@/widgets/sidebar/lib/getSideBarIconClass";

export function SidebarNavigation(
  { isOpen }: { isOpen: boolean },
  { isOpenGroup }: { isOpenGroup: boolean },
) {
  return (
    <div className="flex flex-col gap-2">
      <nav>
        <div className="flex flex-col gap-2 ">
          <Link
            to="/"
            className={` py-2.5 px-3  rounded-xl bg-background-secondary
               ${isOpen && "flex items-center justify-between gap-[50px]"}`}
          >
            <div className="flex items-center gap-2">
              <House className={`${getSideBarIconClass}`} />

              <span
                className={`leading-ui text-secondary text-sm stroke-[1.5] transition-opacity
                duration-350 ${getSidebarVisiibilityClass(isOpen)}`}
              >
                Главная
              </span>
            </div>
          </Link>
          <SidebarGroup label="Обучение" icon={Book} isOpen={isOpen}>
            <SidebarItem
              icon={GraduationCap}
              label="Собеседование"
              isOpenGroup={isOpenGroup}
            />
            <SidebarItem
              icon={SquareMousePointer}
              label="Задачи"
              isOpenGroup={isOpenGroup}
            />
          </SidebarGroup>
          <SidebarGroup label="Блог" icon={BookOpen} isOpen={isOpen}>
            <SidebarItem
              icon={TextSearch}
              label="Все статьи"
              isOpenGroup={isOpenGroup}
            />
            <SidebarItem
              icon={FolderHeart}
              label="Личный блог"
              isOpenGroup={isOpenGroup}
            />
            <SidebarItem
              icon={Pencil}
              label="Написат статью"
              isOpenGroup={isOpenGroup}
            />
            <SidebarItem
              icon={Bookmark}
              label="Сохраненные"
              isOpenGroup={isOpenGroup}
            />
          </SidebarGroup>
          <SidebarGroup label="База Знаний" icon={ListChecks} isOpen={isOpen}>
            <SidebarItem
              icon={GalleryHorizontal}
              label="Ресурсы"
              isOpenGroup={isOpenGroup}
            />
            <SidebarItem
              icon={CircleQuestionMark}
              label="Вопросы"
              isOpenGroup={isOpenGroup}
            />
            <SidebarItem
              icon={PlayingCardsFan}
              label="Коллекции"
              isOpenGroup={isOpenGroup}
            />
          </SidebarGroup>
        </div>
      </nav>
    </div>
  );
}
