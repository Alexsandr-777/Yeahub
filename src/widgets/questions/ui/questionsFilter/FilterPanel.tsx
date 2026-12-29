import { useSearchInput } from "@/features/question-search";
import { SearchInput } from "@/shared/ui";

import { CategoryFilter } from "../questionsFilter/components/CategoryFilter";
import { ComplexityFilter } from "./components/ComplexityFilter";
export function FilterPanel() {
  const { search, onChange } = useSearchInput();
  return (
    <div className="flex flex-col sticky top-[133px] shrink-0 p-6 gap-6 rounded-main bg-[#FFFFFF]">
      <SearchInput value={search} onChange={onChange} />
      <CategoryFilter />
      <ComplexityFilter />
    </div>
  );
}
