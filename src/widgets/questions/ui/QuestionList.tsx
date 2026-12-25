import { QuestionItem, useGetQuestionsQuery } from "@/entities/question";
import { useSearchPageParams } from "@/shared/model";
import { useScrollToWindow } from "@/shared/model";
import { LoaderSpinner, Pagination } from "@/shared/ui";

import { usePaginationValidation } from "../model/hooks/usePaginationValidation";
import { QuestionListEmpty } from "./questionsStatus/QuestionListEmpty";
import { QuestionListError } from "./questionsStatus/QuestionListError";
import { RegistrationBanner } from "./registrationBanner/RegistrationBanner";

export function QuestionList() {
  const { page, setPage } = useSearchPageParams();
  const questionsList = useGetQuestionsQuery({
    page: page,
    limit: 10,
  });
  const questions = questionsList.data?.data;

  const { totalPages } = usePaginationValidation({
    questionsList,
    page,
    setPage,
  });

  useScrollToWindow({ questionsList, page });

  if (questionsList.isLoading)
    return (
      <div className="flex items-center justify-center w-full h-100">
        <LoaderSpinner />
      </div>
    );
  if (questionsList.error)
    return <QuestionListError refetch={questionsList.refetch} />;
  if (!questions?.length) return <QuestionListEmpty />;

  return (
    <div className="flex flex-col gap-6 mb-[130px] ">
      <h3 className="w-full h-12 border-b-[0.5px] border-border  text-2xl leading-ui">
        Вопросы React, JavaScript
      </h3>
      <ul className="flex flex-col gap-6">
        {questions.map((question) => (
          <li key={question.id}>
            <QuestionItem question={question} />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      <RegistrationBanner />
    </div>
  );
}
