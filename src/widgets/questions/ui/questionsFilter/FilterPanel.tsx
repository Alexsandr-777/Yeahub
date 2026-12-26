import { SearchInput } from "@/shared/ui/search-Input";

export function FilterPanel() {
  return (
    <div className="flex sticky top-[133px] shrink-0 p-6 gap-6 rounded-main bg-[#FFFFFF]">
      <SearchInput />
    </div>
  );
}
