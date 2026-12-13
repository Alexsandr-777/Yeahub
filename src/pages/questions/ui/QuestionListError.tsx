import { Button } from "@/shared/ui/button/Button";
import { BUTTON_TEXT } from "@/shared/ui/button/buttonStyle";
import { Info } from "lucide-react";

export function QuestionListError() {
  return (
    <div className="flex flex-col gap-4 w-full m-auto items-center justify-center">
      <div>
        <Info />
      </div>
      <div>
        <p>Не удалось загузить данные</p>
        <p>Попробуйте повторить попытку</p>
      </div>

      <Button label="Повторить" variant="primary" textClassName={BUTTON_TEXT} />
    </div>
  );
}
