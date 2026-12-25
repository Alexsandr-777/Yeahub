import { useEffect } from "react";

import type { useGetQuestionsQuery } from "@/entities/question";
interface scrollToWindowParams {
  questionsList: ReturnType<typeof useGetQuestionsQuery>;
  page: number;
}

export function useScrollToWindow({
  questionsList,
  page,
}: scrollToWindowParams) {
  useEffect(() => {
    const { isFetching, currentData } = questionsList;
    if (!isFetching && currentData) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [isFetching, currentData, page]);
}
