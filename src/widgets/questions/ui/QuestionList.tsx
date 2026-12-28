import { QuestionItem, useGetQuestionsQuery } from "@/entities/question";
import { useDebounce, useScrollToTop, useUrlParams } from "@/shared/model";
import { LoaderState, Pagination } from "@/shared/ui";

import { usePaginationValidation } from "../model/hooks/usePaginationValidation";
import { QuestionListEmpty } from "./questionsStatus/QuestionListEmpty";
import { QuestionListError } from "./questionsStatus/QuestionListError";
import { RegistrationBanner } from "./registrationBanner/RegistrationBanner";

export function QuestionList() {
  const { page, setPage, search, skills, complexity } = useUrlParams();
  const debounceValue = useDebounce(search.trim(), 300);
  const isSearchPending = search.trim() !== debounceValue;
  const questionsList = useGetQuestionsQuery(
    {
      page,
      limit: 10,
      title: debounceValue,
      skills: skills.length > 0 ? skills : undefined,
      skillFilterMode: "ANY",
      complexity: complexity.length > 0 ? complexity.map(Number) : undefined,
    },
    {
      skip: isSearchPending,
    },
  );
  const { data, isFetching, currentData, error, refetch } = questionsList;
  const questions = data?.data;
  const { totalPages } = usePaginationValidation({
    questionsList,
    page,
    setPage,
  });

  const isReady = !isFetching && Boolean(currentData);
  useScrollToTop({ isReady, page });

  if (isFetching || isSearchPending) return <LoaderState />;
  if (error) return <QuestionListError refetch={refetch} />;
  if (!questions?.length) return <QuestionListEmpty search={search} />;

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
