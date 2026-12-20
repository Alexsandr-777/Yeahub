import { useEffect } from "react";
import { useSearchParams } from "react-router";

import { QuestionItem, useGetQuestionsQuery } from "@/entities/question";
import { LoaderSpinner, Pagination } from "@/shared/ui";

import { QuestionListEmpty } from "./questionsStatus/QuestionListEmpty";
import { QuestionListError } from "./questionsStatus/QuestionListError";
import { RegistrationBanner } from "./registrationBanner/RegistrationBanner";

export function QuestionList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageNumber = Number(searchParams.get("page") ?? 1);
  const page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
  const setPage = (pageNumber: number) => {
    setSearchParams({ page: String(pageNumber) });
  };
  const questionsList = useGetQuestionsQuery({
    page: page,
    limit: 10,
  });
  const limit = questionsList.data?.limit ?? 10;
  const total = questionsList.data?.total ?? 0;
  const totalPages = Math.ceil(total / limit);
  const questions = questionsList.data?.data;
  const { isFetching, currentData } = questionsList;

  useEffect(() => {
    if (!isFetching && currentData && totalPages > 0 && page > totalPages) {
      setSearchParams({ page: "1" }, { replace: true });
    }
  }, [isFetching, currentData, totalPages, page, setSearchParams]);

  useEffect(() => {
    if (!isFetching && currentData) {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, [isFetching, currentData, page]);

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
