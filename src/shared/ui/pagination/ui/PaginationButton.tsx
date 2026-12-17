import type { ComponentProps } from "react";

interface PaginationButtonProps extends ComponentProps<"button"> {
  isActive?: boolean;
}
export function PaginationButton({
  isActive,
  children,
  className,
  ...rest
}: PaginationButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={` inline-flex items-center justify-center
        rounded-lg text-sm text-secondary  cursor-pointer size-6.5
        disabled:opacity-30 disabled:cursor-default ${
          isActive ? "bg-primary text-white" : "bg-white"
        }   ${className ?? ""}`}
    >
      {children}
    </button>
  );
}
