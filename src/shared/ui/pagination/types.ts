export type PaginationParams = {
  page: number;
  totalPages: number;
};

export type PaginationItemType =
  | {
      type: "button";
      value: number;
    }
  | {
      type: "dots";
      id: string;
    };
