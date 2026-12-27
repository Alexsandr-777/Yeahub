import { baseApi } from "@/shared/api";

import type { SkillsResponse, SkilsParams } from "../model/type";

const skillsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSkills: builder.query<SkillsResponse, SkilsParams>({
      query: (params) => ({
        url: "/skills",
        method: "GET",
        params,
      }),
    }),
  }),
});
export const { useGetSkillsQuery } = skillsApi;
