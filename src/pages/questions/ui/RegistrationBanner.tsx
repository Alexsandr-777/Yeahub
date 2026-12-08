import { Link } from "react-router";

export function RegistrationBanner() {
  return (
    <div className="w-full m-auto flex justify-between items-center py-4 px-6">
      <p className="text-xl leading-[1.2]">
        Ещё 10 вопросов доступно зарегистрированным пользователям
      </p>
      <Link
        to={"/registration"}
        className=" p-[13px] border border-[#6A0BFF] rounded-xl font-semibold leading-[1.1] text-[#6A0BFF] "
      >
        Зарегестрироваться
      </Link>
    </div>
  );
}
