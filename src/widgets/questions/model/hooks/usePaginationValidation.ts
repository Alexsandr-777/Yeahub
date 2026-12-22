import { useEffect } from "react";

import { useGetQuestionsQuery } from "@/entities/question";

interface PaginationValidationParams {
  questionsList: ReturnType<typeof useGetQuestionsQuery>;
  page: number;
  setPage: (pageNumber: number, replace?: boolean) => void;
}

export function usePaginationValidation({
  questionsList,
  page,
  setPage,
}: PaginationValidationParams) {
  const { isFetching, currentData } = questionsList;
  const limit = questionsList.data?.limit ?? 10;
  const total = questionsList.data?.total ?? 0;
  const totalPages = Math.ceil(total / limit);
  useEffect(() => {
    if (!isFetching && currentData && totalPages > 0 && page > totalPages) {
      setPage(1, true);
    }
  }, [isFetching, currentData, totalPages, page, setPage]);

  return { totalPages };
}
