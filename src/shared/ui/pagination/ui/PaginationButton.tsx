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
  disabled,
}: PaginationButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={` inline-flex items-center justify-center
        rounded-lg text-sm text-secondary  cursor-pointer size-6.5
        disabled:opacity-30 disabled:cursor-default ${
          isActive ? "bg-primary text-white" : "bg-white"
        }`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
