import { SearchInput } from "@/shared/ui/search-Input";
import { useSearchInput } from "@/shared/ui/search-Input/model/hooks/useSearchInput";

export function FilterPanel() {
  const { search, onChange } = useSearchInput();
  return (
    <div className="flex sticky top-[133px] shrink-0 p-6 gap-6 rounded-main bg-[#FFFFFF]">
      <SearchInput value={search} onChange={onChange} />
    </div>
  );
}
