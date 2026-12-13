import type { ReactNode } from "react";

type PaginationButtonProps = {
  onClick: () => void;
  isActive?: boolean;
  children?: ReactNode;
  disabled?: boolean;
};
export function PaginationButton({
  onClick,
  isActive,
  children,
}: PaginationButtonProps) {
  return (
    <button
      onClick={onClick}
      className={` inline-flex items-center justify-center
        rounded-lg text-sm text-secondary  cursor-pointer py-0.5 px-1.5
        disabled:opacity-30 disabled:cursor-not-allowed ${
          isActive ? "bg-primary text-white" : "bg-white"
        }`}
    >
      {children}
    </button>
  );
}
