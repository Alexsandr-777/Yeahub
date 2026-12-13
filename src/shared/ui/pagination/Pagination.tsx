import { PaginationButton } from "./PaginationButton";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";

type PaginationProps = {
  setPage: (page: number) => void;
  page: number;
  total: number;
  limit: number;
};

export function Pagination({ page, setPage, total, limit }: PaginationProps) {
  const totalPage = Math.ceil(total / limit);
  const arrayNumberPage = [];
  for (let i = 1; i <= totalPage; i++) {
    arrayNumberPage.push(i);
  }
  const handleChangePage = (numPage: number) => {
    setPage(numPage);
  };

  let start = page <= 3 ? 0 : page - 3;
  if (start > totalPage - 6) {
    start = totalPage - 6;
  }
  const end = start + 6;

  const visiblePage = arrayNumberPage.slice(start, end);

  return (
    <div className="mt-5">
      <div>
        <ol className="flex items-center justify-center gap-2">
          <li className="flex items-center justify-center ">
            <PaginationButton
              onClick={() => handleChangePage(page - 1)}
              disabled={page <= 1}
            >
              <CircleChevronLeft className="w-7 h-7  text-primary stroke-1" />
            </PaginationButton>
          </li>
          {!visiblePage.includes(1) && (
            <li>
              <PaginationButton onClick={() => handleChangePage(1)}>
                1
              </PaginationButton>
              {visiblePage[0] > 2 && <span>...</span>}
            </li>
          )}

          {visiblePage.map((item) => {
            return (
              <li key={item}>
                <PaginationButton
                  onClick={() => handleChangePage(item)}
                  isActive={page === item}
                >
                  {item}
                </PaginationButton>
              </li>
            );
          })}

          {!visiblePage.includes(totalPage) && (
            <li>
              {totalPage - visiblePage[visiblePage.length - 1] > 1 && (
                <span>...</span>
              )}
              <PaginationButton onClick={() => handleChangePage(totalPage)}>
                {totalPage}
              </PaginationButton>
            </li>
          )}
          <li className="flex items-center justify-center">
            <PaginationButton
              onClick={() => handleChangePage(page + 1)}
              disabled={page >= totalPage}
            >
              <CircleChevronRight className="w-7 h-7  text-primary stroke-1" />
            </PaginationButton>
          </li>
        </ol>
      </div>
    </div>
  );
}
