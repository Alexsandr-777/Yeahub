import { BUTTON_BASE, BUTTON_TEXT } from "@/shared/ui/button/buttonStyle";
import type { ButtonProps } from "@/shared/ui/button/type";

const buttonVariants = {
  primary: "bg-primary text-white  cursor-pointer rounded-xl",
  danger: "border border-border-red text-border-red cursor-pointer rounded-xl",
};

export function Button({
  label,
  icon: Icon,
  variant,
  onClick,
  iconClassName,
  textClassName,
  className,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        ${buttonVariants[variant]}  
        ${className ?? BUTTON_BASE}`}
    >
      {Icon && <Icon className={iconClassName} />}
      <span className={textClassName ?? BUTTON_TEXT}>{label}</span>
    </button>
  );
}
