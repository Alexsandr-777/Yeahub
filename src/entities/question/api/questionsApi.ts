import { baseApi } from "@/shared/api";

import type { QuestionParams, QuestionsResponse } from "../model/type/types";

export const questionsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestions: builder.query<QuestionsResponse, QuestionParams>({
      query: (params) => ({
        url: "/questions/public-questions",
        method: "GET",
        params,
      }),
    }),
  }),
});
export const { useGetQuestionsQuery } = questionsApi;
