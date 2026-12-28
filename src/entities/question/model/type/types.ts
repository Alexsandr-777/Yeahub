export type QuestionsResponse = {
  data: QuestionItem[];
  total: number;
  page?: number;
  limit?: number;
};

export type QuestionParams = {
  page?: number;
  limit?: number;
  title?: string;
  skills?: string[];
  skillFilterMode?: "ALL" | "ANY";
  complexity?: number[];
};

export type QuestionItem = {
  id: number;
  title: string;
  slug?: string;
  description: string;
  code?: string | null;
  imageSrc?: string | null;
  shortAnswer?: string;
  rate?: number;
  complexity?: number;
  createdById: string;
  questionSpecializations: QuestionSpecialization[];
  questionSkills: QuestionSkill[];
  createdAt: string;
  updatedAt: string;
  createdBy: AuthorQuestion;
};

export type QuestionSpecialization = {
  id: number;
  title: string;
  slug?: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};
type QuestionSkill = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};
interface AuthorQuestion {
  id: string;
  username: string;
}

