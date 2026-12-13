import { useNavigate } from "react-router";
import { Button } from "@/shared/ui/button/Button";

export function RegistrationBanner() {
  const navigate = useNavigate();
  return (
    <div className="w-full m-auto flex justify-between items-center py-4 px-6 bg-purple rounded-xl">
      <p className="text-xl leading-ui">
        Полная база вопросов доступна зарегистрированным пользователям
      </p>
      <Button
        onClick={() => navigate("/registration")}
        label="Регистрация"
        variant="primary"
      />
    </div>
  );
}
