import { useSearchParams } from "react-router";

export function useSearchPageParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageNumber = Number(searchParams.get("page") ?? 1);
  const page = Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;

  const setPage = (pageNumber: number, replace = false) => {
    setSearchParams({ page: String(pageNumber) }, { replace: replace });
  };

  return {
    page,
    setPage,
  };
}
