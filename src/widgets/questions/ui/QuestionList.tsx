import { QuestionItem, useGetQuestionsQuery } from "@/entities/question";
import { useScrollToTop } from "@/shared/model";
import { useUrlParams } from "@/shared/model";
import { useDebounce } from "@/shared/model/hooks/useDebounce";
import { LoaderSpinner, Pagination } from "@/shared/ui";

import { usePaginationValidation } from "../model/hooks/usePaginationValidation";
import { QuestionListEmpty } from "./questionsStatus/QuestionListEmpty";
import { QuestionListError } from "./questionsStatus/QuestionListError";
import { RegistrationBanner } from "./registrationBanner/RegistrationBanner";

export function QuestionList() {
  const { page, setPage, search } = useUrlParams();
  const debounceValue = useDebounce(search.trim(), 300);
  const questionsList = useGetQuestionsQuery({
    page,
    limit: 10,
    title: debounceValue,
  });
  const { isFetching, currentData } = questionsList;
  const questions = questionsList.data?.data;
  const { totalPages } = usePaginationValidation({
    questionsList,
    page,
    setPage,
  });

  const isReady = !isFetching && Boolean(currentData);
  useScrollToTop({ isReady, page });

  if (questionsList.isLoading)
    return (
      <div className="flex items-center justify-center w-full h-100">
        <LoaderSpinner />
      </div>
    );
  if (questionsList.error)
    return <QuestionListError refetch={questionsList.refetch} />;

  if (!questions?.length) {
    if (search.trim() !== debounceValue || isFetching) {
      return <LoaderSpinner />;
    }
    return <QuestionListEmpty search={search} />;
  }

  return (
    <div className="flex flex-col gap-10 mb-[130px] bg-[#FFFFFF] pt-6 px-5 pb-10 rounded-main  ">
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
