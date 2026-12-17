import { Button } from "@/shared/ui/button/Button";
import { useNavigate } from "react-router";

export function QuestionListEmpty() {
  const navigate = useNavigate();
  return (
    <div className="flex  flex-1 items-center justify-center">
      <div
        className="flex flex-col gap-6 items-center justify-center border border-border p-20 
        rounded-2xl bg-background shadow-(--shadow-card)   "
      >
        <p className="text-secondary font-semibold">Список вопросов пуст</p>
        <Button
          onClick={() => navigate("/")}
          label="Вернуться на главную"
          variant="primary"
        />
      </div>
    </div>
  );
}
