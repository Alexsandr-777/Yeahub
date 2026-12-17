import { Button } from "@/shared/ui/button/Button";
import { Info } from "lucide-react";

type QuestionListErrorProps = {
  refetch: () => void;
};

export function QuestionListError({ refetch }: QuestionListErrorProps) {
  return (
    <div className="flex w-full  items-center justify-center">
      <div
        className="flex flex-col gap-6 items-center justify-center border border-border p-20 
        rounded-2xl bg-background shadow-(--shadow-card)   "
      >
        <div className=" text-red-500">
          <Info className="size-10" />
        </div>
        <div className="flex flex-col gap-1 items-center justify-center">
          <p className="font-semibold text-lg">Не удалось загрузить данные</p>
          <p className="text-sm text-muted">Попробуйте повторить попытку</p>
        </div>

        <Button onClick={refetch} label="Повторить" variant="primary" />
      </div>
    </div>
  );
}
