import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { BUTTON_BASE, BUTTON_TEXT } from "./buttonStyle";

const buttonVariants = {
  primary: "bg-primary text-white  cursor-pointer rounded-xl",
  danger: "border border-border-red text-border-red cursor-pointer rounded-xl",
};
interface ButtonProps extends ComponentProps<"button"> {
  label: string;
  icon?: LucideIcon;
  variant: "primary" | "danger";
  iconClassName?: string;
  textClassName?: string;
}

export function Button({
  label,
  icon: Icon,
  variant,
  iconClassName,
  textClassName,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      className={`
        ${buttonVariants[variant]}  
        ${className ?? BUTTON_BASE}`}
    >
      {Icon && <Icon className={iconClassName} />}
      <span className={textClassName ?? BUTTON_TEXT}>{label}</span>
    </button>
  );
}
