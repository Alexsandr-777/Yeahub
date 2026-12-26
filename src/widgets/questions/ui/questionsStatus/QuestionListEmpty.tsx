import { useNavigate } from "react-router";

import { useUrlParams } from "@/shared/model";
import { Button } from "@/shared/ui";

export function QuestionListEmpty({ search }: { search: string }) {
  const { deleteParams } = useUrlParams();
  const navigate = useNavigate();
  return (
    <div className="flex  flex-1 items-center justify-center">
      <div
        className="flex flex-col gap-6 items-center justify-center border border-border p-20 
        rounded-2xl bg-background shadow-(--shadow-card)   "
      >
        {search ? (
          <>
            <p className="text-secondary font-semibold">
              К сожалению, по запросу{" "}
              <span className="italic text-primary">{search}</span> ничего не
              найдено. Попробуйте изменить запрос или воспользуйтесь нашими
              категориями.
            </p>
            <Button
              onClick={() => deleteParams("search")}
              label="Сбросить фильтры"
              variant="primary"
            />
          </>
        ) : (
          <>
            <p className="text-secondary font-semibold">Список вопросов пуст</p>
            <Button
              onClick={() => navigate("/")}
              label="Вернуться на главную"
              variant="primary"
            />
          </>
        )}
      </div>
    </div>
  );
}
