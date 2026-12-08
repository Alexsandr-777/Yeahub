import logoYeahub from "@/shared/assets/icon/logoYeahub.svg";

export function Footer() {
  return (
    <footer className="w-full bg-[#18003E] ">
      <div className="max-w-[1216px] mx-auto flex flex-col pt-[30px]">
        <img
          src={logoYeahub}
          alt="logoYeahub"
          className="w-[99px] h-[32px] brightness-0 invert"
        />

        <div className="flex flex-col mt-[30px] gap-4">
          <p className=" text-white leading-[1.27] font-normal ">
            Выбери, каким будет IT завтра, вместе с нами
          </p>
          <p className=" leading-[1.27] font-normal  text-xs  text-[#8C8C8C]">
            YeaHub — это полностью открытый проект, призванный объединить и
            улучшить IT-сферу. Наш исходный код доступен для просмотра на
            GitHub. Дизайн проекта также открыт для ознакомления в Figma.
          </p>
        </div>

        <hr className="w-full border-t border-[#E6E6E6]/10 mt-[35px]" />

        <div>
          <p>© 2024 YeaHub Документы</p>
          <div>
            <p>Ищите нас и в других соцсетях @yeahub_it</p>
            <div>
              <a href="">figma-icon</a>
              <a href="">telegramm-icon</a>
              <a href="">tic-toc-icon</a>
              <a href="">you-tube-icon</a>
              <a href="">git-hub-icon</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
