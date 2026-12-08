import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import popoverElipses from "@/shared/assets/icon/popoverElipses.svg";
import { NavLink } from "react-router";
import { PanelRightClose, GraduationCap, History, Heart } from "lucide-react";

export function QuestionPopover({ id }: { id: number }) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Выпадающее меню вопроса"
          className="flex items-center justify-center rounded-lg w-7 h-7 hover:bg-[#f4f4f4] cursor-pointer"
        >
          <img
            src={popoverElipses}
            alt="popoverElipses"
            className="w-1 h-3.5 opacity-80"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="bottom"
          align="end"
          sideOffset={8}
          className="z-10 bg-white rounded-[20px] border border-[#E8E8E8] p-1.5
          shadow-[0_4px_10px_0_#6A6376] flex flex-col gap-1.5
          *:rounded-xl *:py-1.5 *:px-5 *:hover:bg-[#F4F4F4] *:hover:text-[#6A0BFF] *:flex  *:items-center *:gap-4
          *:data-disabled:opacity-50 *:data-disabled: pointer-event-none *:font-normal *:text-sm
          *:leading-[1.2] 
          [&_svg]:size-5 [&_svg]:stroke-1.5
          "
        >
          <DropdownMenu.Item asChild>
            <NavLink to={`/questions/${id}`}>
              <PanelRightClose />
              Подробнее
            </NavLink>
          </DropdownMenu.Item>

          <DropdownMenu.Item disabled>
            <GraduationCap />
            Изучено
          </DropdownMenu.Item>

          <DropdownMenu.Item disabled>
            <History />
            Заново
          </DropdownMenu.Item>

          <DropdownMenu.Item disabled>
            <Heart />
            Избранное
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
