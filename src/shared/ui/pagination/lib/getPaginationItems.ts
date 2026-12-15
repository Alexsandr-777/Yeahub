import type { PaginationParams, PaginationItemType } from "../types";
export const getPaginationItems = ({ page, totalPages }: PaginationParams) => {
  if (totalPages <= 0) return [];
  const numbersPage: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    numbersPage.push(i);
  }

  let start = page <= 3 ? 0 : page - 3;
  if (start > totalPages - 6) {
    start = Math.max(0, totalPages - 6);
  }
  const end = start + 6;

  const visiblePages = numbersPage.slice(start, end);

  const paginationItems: PaginationItemType[] = visiblePages.map((num) => ({
    type: "button",
    value: num,
  }));
  if (!visiblePages.includes(1)) {
    if (visiblePages[0] > 2) {
      paginationItems.unshift({ type: "dots", id: "start-dots" });
    }

    paginationItems.unshift({ type: "button", value: 1 });
  }
  if (!visiblePages.includes(totalPages)) {
    if (totalPages - visiblePages[visiblePages.length - 1] > 1) {
      paginationItems.push({ type: "dots", id: "end-dots" });
    }

    paginationItems.push({ type: "button", value: totalPages });
  }
  return paginationItems;
};
