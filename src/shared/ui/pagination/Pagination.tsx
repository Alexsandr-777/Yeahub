import { PaginationButton } from "./PaginationButton";
import { CircleChevronLeft, CircleChevronRight } from "lucide-react";
import { getPaginationItems } from "@/shared/ui/pagination/lib/getPaginationItems";

type PaginationProps = {
  setPage: (page: number) => void;
  page: number;
  total: number;
  limit: number;
};

export function Pagination({ page, setPage, total, limit }: PaginationProps) {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;
  const items = getPaginationItems({ page, totalPages });
  const handleChangePage = (pageNumber: number) => {
    setPage(pageNumber);
  };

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

          {items.map((item) => {
            if (item.type === "dots") {
              return <li key={item.id}>...</li>;
            }
            return (
              <li key={item.value}>
                <PaginationButton
                  onClick={() => handleChangePage(item.value)}
                  isActive={page === item.value}
                >
                  {item.value}
                </PaginationButton>
              </li>
            );
          })}

          <li className="flex items-center justify-center">
            <PaginationButton
              onClick={() => handleChangePage(page + 1)}
              disabled={page >= totalPages}
            >
              <CircleChevronRight className="w-7 h-7  text-primary stroke-1" />
            </PaginationButton>
          </li>
        </ol>
      </div>
    </div>
  );
}
