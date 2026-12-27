//TOTDO: перенксти в shared

import { useUrlParams } from "@/shared/model/hooks/useUrlParams";

export function useSearchInput() {
  const { search, setSearch } = useUrlParams();
  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value, true);
  };

  return {
    onChange,
    search,
  };
}
