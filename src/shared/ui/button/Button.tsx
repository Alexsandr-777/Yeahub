import type { ButtonProps } from "@/shared/ui/button/type";

const buttonVariants = {
  primary: "bg-primary text-white  cursor-pointer",
  danger: "border border-border-red text-border-red cursor-pointer",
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
      className={`${buttonVariants[variant]}  ${className ?? ""}`}
    >
      {Icon && <Icon className={iconClassName} />}
      <span className={textClassName}>{label}</span>
    </button>
  );
}
