import { Search } from "lucide-react";

import { useSearchInput } from "@/shared/ui/search-Input/model/hooks/useSearchInput";

export function SearchInput() {
  const { search, onChange } = useSearchInput();
  return (
    <div
      className="flex items-center  w-[312px] rounded-[68px] border border-border py-3 px-6 
    focus-within:border-primary gap-4 "
    >
      <Search className="size-5 shrink-0 text-[#A3A3A3]" />
      <input
        className="  flex-1   min-w-0 font-normal leading-1.3 
       focus:outline-none focus:ring-0 text-secondary  placeholder:text-[#A3A3A3]"
        type="text"
        value={search}
        onChange={onChange}
        placeholder="Введите запрос"
      />
    </div>
  );
}
