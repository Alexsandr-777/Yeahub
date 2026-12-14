export const getPaginationItems = (page, totalPages) => {
  const numbersPage = [];
  for (let i = 1; i <= totalPages; i++) {
    numbersPage.push(i);
  }

  let start = page <= 3 ? 0 : page - 3;
  if (start > totalPages - 6) {
    start = Math.max(0, totalPages - 6);
  }
  const end = start + 6;

  const visiblePages = numbersPage.slice(start, end);

  const itemsPage = visiblePages.map((num) => ({
    type: "button",
    value: num,
  }));
  if (!visiblePages.includes(1)) {
    if (visiblePages[0] > 2) {
      itemsPage.unshift({ type: "dots", id: "start-dots" });
    }

    itemsPage.unshift({ type: "button", value: 1 });
  }
  if (!visiblePages.includes(totalPages)) {
    if (totalPages - visiblePages[visiblePages.length - 1] > 1) {
      itemsPage.push({ type: "dots", id: "end-dots" });
    }

    itemsPage.push({ type: "button", value: totalPages });
  }
  return itemsPage;
};
