export interface SkilsParams {
  page?: number;
  limit?: number;
}

interface Skill {
  id: number;
  title: string;
}

export interface SkillsResponse {
  total: number;
  page: number;
  limit: number;
  data: Skill[];
}
