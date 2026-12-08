import { baseApi } from "@/shared/api/baseApi";
import type { QuestionsResponse, QuestionParams } from "./types";

export const getQuestionsApi = baseApi.injectEndpoints({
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
export const { useGetQuestionsQuery } = getQuestionsApi;
