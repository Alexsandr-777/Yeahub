import type { ComponentProps } from "react";

interface FilterOptionButtonProps extends ComponentProps<"button"> {
  isSelected?: boolean;
}

export function FilterOptionButton({
  children,
  isSelected,
  ...rest
}: FilterOptionButtonProps) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center rounded-xl py-1.5 px-4 gap-2 border
        ${isSelected ? "border-primary border-2 text-primary" : "border-border-secondary"}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}
